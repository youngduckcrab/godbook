---
title: 초등적분에 관한 리우빌 정리
summary: 초등 확대에서 원시함수를 갖는 원소는 밑체 안에서 로그 미분의 일차결합과 한 원소의 미분의 합으로 쓰인다는 것을 탑의 층마다 내려오며 증명한다. 상수체가 같다는 가정이 하는 일을 보고, 결과를 영역 위의 함수와 실함수의 말로 옮긴다.
concepts:
  - logarithmic-and-exponential-elements
  - rationally-independent-coefficients
  - logarithmic-derivatives-in-a-transcendental-extension
  - averaging-over-a-finite-extension
  - liouville-theorem-on-elementary-integrals
  - elementary-antiderivatives-on-regions
  - new-constants-in-elementary-integrals
---

초등함수의 원시함수를 찾을 때 시도할 수 있는 식은 끝이 없어 보입니다. 이 단원의 정리는 그 범위를 한 줄로 줄입니다. 답이 있다면 처음 함수와 같은 재료로 된 함수 하나와, 같은 재료의 로그 몇 개를 상수배해 더한 것뿐입니다.

증명은 초등 확대의 탑을 한 층씩 내려갑니다. 먼저 로그와 지수를 붙인 층을 봅니다. [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]에서는 그런 원소의 다항식을 미분할 때 차수가 어떻게 변하는지 보고, 새 상수가 생기지 않는지 밑체 안에서 판정하는 법을 얻습니다. [[rationally-independent-coefficients|로그 미분의 합의 계수를 고르기]]로 합칠 수 있는 로그를 미리 합쳐 두면, 단순극과 이중 이상의 극을 비교하는 것만으로 [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 합이 밑체로 내려옵니다. 근을 붙인 층은 방법이 다릅니다. [[averaging-over-a-finite-extension|유한 확대에서의 평균]]은 켤레를 모두 더하고 곱해 새 원소를 없앱니다.

이 세 경우를 귀납법으로 이으면 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]가 됩니다. 이름이 같은 정함수에 관한 정리와는 다른 정리입니다. 귀납 가정을 쓸 때 밑체가 바뀐다는 것과, 계수가 상수라는 것이 어느 층에서 쓰이는지를 눈여겨보십시오.

정리는 미분체의 말로 되어 있으므로 함수의 말로 옮겨야 합니다. [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]은 아주 작은 영역에서라도 초등함수인 원시함수가 있으면 밑체 안의 등식이 하나 나온다는 것이고, 실함수에 대한 물음도 이리로 옮겨집니다. 마지막 [[new-constants-in-elementary-integrals|상수체가 커질 때의 초등적분]]에서는 상수체의 가정을 빼면 무엇이 달라지는지를 아크탄젠트로 확인합니다.
