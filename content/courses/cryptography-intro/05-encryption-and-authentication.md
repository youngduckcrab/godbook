---
title: 여러 번 쓰는 암호와 인증
summary: 같은 열쇠로 여러 번 암호화하고 인증할 때의 안전성을 정의하고, 의사난수 함수로 그런 암호와 꼬리표를 만들며, 둘을 합쳐 암호문을 고치는 공격까지 막는다.
concepts:
  - chosen-plaintext-security
  - encryption-from-a-pseudorandom-function
  - counter-mode-encryption
  - message-authentication-code
  - hash-then-prf-authentication
  - chosen-ciphertext-security
  - encrypt-then-mac
---

[[pseudorandom-function|의사난수 함수]]를 손에 넣었으니 이제 쓸 차례입니다. 앞에서 다룬 [[indistinguishable-encryption|한 번 쓰는 열쇠의 비밀성]]은 암호문 하나를 본 공격자만 생각했습니다. 이 단원에서는 같은 열쇠를 여러 번 쓰고, 공격자도 가만히 듣기만 하지 않습니다.

먼저 [[chosen-plaintext-security|고른 원문 공격에 대한 안전성]]을 정의합니다. 공격자는 원문을 두 개씩 내며 어느 쪽이 암호화되는지 알아내려 합니다. 이 정의에서 바로 나오는 결론이 하나 있습니다. 같은 원문을 늘 같은 암호문으로 바꾸는 암호는 두 번이면 깨집니다. 그래서 암호화에는 난수가 필요합니다.

[[encryption-from-a-pseudorandom-function|의사난수 함수로 만든 암호]]가 난수를 쓰는 가장 단순한 방법입니다. 무작위 번호를 하나 고르고 그 번호에서의 함숫값을 가리개로 씁니다. 증명은 이 단원에서 되풀이되는 두 걸음으로 되어 있습니다. 함수를 진짜 무작위 함수로 바꾸고, 그다음에는 번호가 겹치는 사건의 확률만 셉니다. [[counter-mode-encryption|번호를 하나씩 늘리는 암호]]는 같은 생각을 긴 원문에 씁니다. 번호 하나로 원문 전체를 덮으므로 암호문이 조금만 길어집니다.

여기까지는 내용을 숨기는 일입니다. 내용이 바뀌지 않았음을 확인하는 일은 따로 해야 합니다. [[message-authentication-code|메시지 인증 부호]]는 메시지에 붙이는 꼬리표이고, 의사난수 함수의 값이 곧 좋은 꼬리표입니다. 긴 메시지에는 조각마다 꼬리표를 붙이고 싶어지지만 그렇게 하면 쉽게 깨집니다. [[hash-then-prf-authentication|해시한 뒤 의사난수 함수로 인증하기]]에서는 [[universal-hash-family|보편 해시족]]으로 메시지를 줄인 다음 함수를 한 번만 부릅니다. 공격자가 메시지를 답을 보며 고르는데도 두 메시지를 미리 정한 경우의 확률만으로 충분한 까닭이 이 증명의 볼거리입니다.

마지막으로 공격자에게 암호문을 고쳐 보내는 일까지 허락합니다. 그것이 [[chosen-ciphertext-security|고른 암호문 공격에 대한 안전성]]입니다. 앞에서 만든 두 암호는 글자 하나를 뒤집는 것만으로 무너집니다. [[encrypt-then-mac|암호화한 뒤 꼬리표 붙이기]]는 암호와 인증을 합쳐 이 틈을 메웁니다. 합치는 차례가 중요하다는 것도 같은 항목에서 봅니다. 꼬리표를 원문에 먼저 붙이면 왜 증명이 무너지는지, 증명을 읽은 뒤에 직접 짚어 보십시오.
