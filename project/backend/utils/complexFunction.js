// A function with cyclomatic complexity > 10
function processUserActions(actions) {
  let result = [];

  for (let i = 0; i < actions.length; i++) {
    const action = actions[i];

    if (action.type === 'ADD') {
      if (action.payload && action.payload.name) {
        result.push({ status: 'success', message: `Added ${action.payload.name}` });
      } else {
        result.push({ status: 'error', message: 'Invalid ADD action' });
      }
    } else if (action.type === 'UPDATE') {
      if (action.payload && action.payload.id) {
        if (action.payload.name) {
          result.push({ status: 'success', message: `Updated item ${action.payload.id} to ${action.payload.name}` });
        } else {
          result.push({ status: 'error', message: 'Name is required for UPDATE' });
        }
      } else {
        result.push({ status: 'error', message: 'ID is required for UPDATE' });
      }
    } else if (action.type === 'DELETE') {
      if (action.payload && action.payload.id) {
        result.push({ status: 'success', message: `Deleted item ${action.payload.id}` });
      } else {
        result.push({ status: 'error', message: 'ID is required for DELETE' });
      }
    } else if (action.type === 'VIEW') {
      if (action.payload && action.payload.id) {
        result.push({ status: 'success', message: `Viewed item ${action.payload.id}` });
      } else {
        result.push({ status: 'error', message: 'ID is required for VIEW' });
      }
    } else {
      result.push({ status: 'error', message: `Unknown action type: ${action.type}` });
    }
  }

  return result;
}

module.exports = processUserActions;