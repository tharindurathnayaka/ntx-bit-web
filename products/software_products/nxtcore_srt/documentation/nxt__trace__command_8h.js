var nxt__trace__command_8h =
[
    [ "nxt_trace_command_t", "structnxt__trace__command__t.html", "structnxt__trace__command__t" ],
    [ "nxt_trace_response_t", "structnxt__trace__response__t.html", "structnxt__trace__response__t" ],
    [ "nxt_trace_command_handler_t", "nxt__trace__command_8h.html#ac1bd13f752ec564e6b33b326e0f6a991", null ],
    [ "nxt_trace_command_id_t", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbf", [
      [ "NXT_TRACE_CMD_NONE", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa05870e6d7f48d98a1481dfc53de63224", null ],
      [ "NXT_TRACE_CMD_START", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa8cea2f471e6d3f64bc811e56b58be40d", null ],
      [ "NXT_TRACE_CMD_STOP", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa17296969ebc10d1caadd454e6829e2b2", null ],
      [ "NXT_TRACE_CMD_CLEAR_BUFFER", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa0c63881c89ff38ba6010cfff584fae76", null ],
      [ "NXT_TRACE_CMD_SET_EVENT_MASK", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfaf6e3d0d493847c79326d9deafbde5903", null ],
      [ "NXT_TRACE_CMD_GET_TASK_LIST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa43ddb1751c17eec1cedba3f7b86c8812", null ],
      [ "NXT_TRACE_CMD_GET_MUTEX_LIST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa83a975acb8aadea26f4f755c454bc838", null ],
      [ "NXT_TRACE_CMD_GET_SEMAPHORE_LIST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa7f9697df9543e4f8f1c59639644df54e", null ],
      [ "NXT_TRACE_CMD_GET_TIMER_LIST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa0d2f5496bc575d10f725164dba1a59b0", null ],
      [ "NXT_TRACE_CMD_GET_QUEUE_LIST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfaf7cc2cecb71a01a5a7bfe7a1bf6433d9", null ],
      [ "NXT_TRACE_CMD_TEST", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfa156c76264eca0241307a636d10b8f207", null ],
      [ "NXT_TRACE_CMD_COUNT", "nxt__trace__command_8h.html#a0e8a72023f0e809e25ebc7ac159c5cbfadf2d81220bde7155b652c4efd3111d5e", null ]
    ] ],
    [ "nxt_trace_command_status_t", "nxt__trace__command_8h.html#ab1c555d6289f464de8576ba3cff49a23", [
      [ "NXT_TRACE_CMD_IDLE", "nxt__trace__command_8h.html#ab1c555d6289f464de8576ba3cff49a23a2379f9f860c703bc9ee34fc112630dd1", null ],
      [ "NXT_TRACE_CMD_RECEIVED", "nxt__trace__command_8h.html#ab1c555d6289f464de8576ba3cff49a23ac829c458f5a4da0c6fc96a1b2249c2f3", null ],
      [ "NXT_TRACE_CMD_DONE", "nxt__trace__command_8h.html#ab1c555d6289f464de8576ba3cff49a23ab14fd50f9903c435cdfde3b3feb52345", null ],
      [ "NXT_TRACE_CMD_ERROR", "nxt__trace__command_8h.html#ab1c555d6289f464de8576ba3cff49a23a52d66085acb8d77515d49435cc8d5cd0", null ]
    ] ],
    [ "nxt_trace_result_t", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eb", [
      [ "NXT_TRACE_RESULT_OK", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eba878edfce202ad4cfe58c282c48985ec0", null ],
      [ "NXT_TRACE_RESULT_ERROR", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0ebaae89d5ea8549ade9e9eb9e1d1fb46f5a", null ],
      [ "NXT_TRACE_RESULT_INVALID_COMMAND", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eba20285f4d1ad4cfefc3ea742f07467448", null ],
      [ "NXT_TRACE_RESULT_INVALID_PARAMETER", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eba5ad32ea903ade97e6e684301b6643774", null ],
      [ "NXT_TRACE_RESULT_BUSY", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0ebaee493a2efdf770f7604bfe820b5e9f47", null ],
      [ "NXT_TRACE_RESULT_TIMEOUT", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0ebaef0fb41d041f62a58d0efd3958758718", null ],
      [ "NXT_TRACE_RESULT_NOT_SUPPORTED", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eba18e195993f38b1ce4f116cd3e610e87d", null ],
      [ "NXT_TRACE_RESULT_SEQUENCE_ERROR", "nxt__trace__command_8h.html#a38a36e5dee6794c759e60b3389f7e0eba6d17cb4dd6fcc327e27168410e41c3c1", null ]
    ] ],
    [ "nxt_trace_command_clear_response", "nxt__trace__command_8h.html#aff40f6b75700ece11b99f6f43f82d316", null ],
    [ "nxt_trace_command_get_response", "nxt__trace__command_8h.html#a0208c88429a669b459473b389bf961ce", null ],
    [ "nxt_trace_command_get_sequence", "nxt__trace__command_8h.html#ad4bda4e3219c78e9f7916d1e490ad759", null ],
    [ "nxt_trace_command_init", "nxt__trace__command_8h.html#aefe889245b846d21efa00e341a8f1c44", null ],
    [ "nxt_trace_command_is_new", "nxt__trace__command_8h.html#a1971342cb1595726299d73769d1717c2", null ],
    [ "nxt_trace_command_process", "nxt__trace__command_8h.html#ada5ac87dfedfcc7d4205454fb3487e8a", null ]
];