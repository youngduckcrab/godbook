---
title: 계산을 가정하지 않는 암호
summary: 공격자의 계산에 한계를 두지 않고도 되는 일을 모은다. 짧은 씨앗으로 고르는 보편 해시족을 정의하고, 그것으로 한 번의 인증을 하고 고르지 않은 난수에서 고른 난수를 뽑는다. 비밀 하나를 여러 사람에게 나누어, 정해진 수가 모이면 되살아나고 그보다 적으면 아무것도 드러나지 않게 한다.
concepts:
  - universal-hash-family
  - authentication-by-universal-hashing
  - collision-probability-and-min-entropy
  - leftover-hash-lemma
  - secret-sharing-scheme
  - shamir-secret-sharing
---

긴 글을 완전히 감추려면 긴 열쇠가 필요합니다. 그러나 암호가 하는 일이 감추는 것만은 아닙니다. 이 단원의 세 가지 일, 곧 글이 고쳐지지 않았음을 확인하는 일, 고르지 않은 난수를 고르게 만드는 일, 비밀을 나누어 맡기는 일은 공격자가 아무리 많이 계산해도 되는 방법이 있습니다.

앞의 두 가지는 같은 도구를 씁니다. [[universal-hash-family|보편 해시족]]은 짧은 씨앗으로 고르는 함수들의 모임으로, 서로 다른 두 입력의 값이 겹칠 확률이 작습니다. 직선 $ax + b$와 다항식의 값이 그 예입니다. [[authentication-by-universal-hashing|해시족으로 하는 한 번의 인증]]에서는 씨앗을 비밀 열쇠로 삼아 글마다 꼬리표를 붙입니다. 꼬리표 하나를 본 공격자가 다른 글의 꼬리표를 맞힐 확률을 정확히 구합니다.

난수를 고르게 만들려면 먼저 지금 가진 난수가 얼마나 고르지 않은지를 재야 합니다. [[collision-probability-and-min-entropy|충돌 확률과 최소 엔트로피]]가 그 자입니다. 엔트로피가 평균을 재는 데 비해 최소 엔트로피는 가장 맞히기 쉬운 값을 봅니다. [[leftover-hash-lemma|남은 해시 보조정리]]는 최소 엔트로피가 $k$인 난수를 해시하면 $k$보다 조금 짧은 길이의 거의 고른 단어가 나온다고 말합니다. 씨앗은 남에게 알려져도 됩니다. "거의"의 정도는 앞 단원의 [[statistical-distance|통계적 거리]]로 잽니다.

마지막은 [[secret-sharing-scheme|문턱 비밀 나누기]]입니다. 완전 비밀성의 생각을 여러 사람에게로 넓힌 것으로, 모자란 수의 조각이 비밀과 독립일 것을 요구합니다. [[shamir-secret-sharing|샤미르의 비밀 나누기]]는 점 $t$개가 차수 $t - 1$ 이하인 다항식을 정한다는 사실만으로 이것을 이룹니다.
