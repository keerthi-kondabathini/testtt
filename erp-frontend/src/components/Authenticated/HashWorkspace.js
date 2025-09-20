import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';
import useDomainInfo from 'src/hooks/useDomainDetector';
import {
  selectWorkSpaceJoined,
  selectWorkspaceName
} from 'src/slices/authSlice';
import WorkspaceRedirect from './RedirectToWorkspace';

const HashWorkspace = ({ children }) => {
  const hasWorkspace = useSelector(selectWorkSpaceJoined);
  const workspaceName = useSelector(selectWorkspaceName);
  const { tld, domain, subdomain } = useDomainInfo();
  if (domain != 'erpz' || tld == 'localhost' || subdomain == 'staging') {
    return <>{children}</>;
  }
  if (!hasWorkspace) {
    return <Navigate to={'/joinWorkspace'} replace />;
  }

  if (subdomain && subdomain == workspaceName) {
    return <>{children}</>;
  }
  return (
    <WorkspaceRedirect workspace={workspaceName} tld={tld} domain={domain} />
  );
};

HashWorkspace.prototype = {
  children: PropTypes.node
};

export default HashWorkspace;
