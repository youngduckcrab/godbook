---
title: 리우빌 해와 에어리 방정식
summary: 대수적 원소와 원시함수와 지수를 유한 번 붙여 만든 체 안에 선형 미분방정식의 해가 있는지를 묻는다. 값매김으로 리우빌 해를 대수적인 해로 끌어내리고, 에어리 방정식이 리우빌 해를 갖지 않으며 그 미분 갈루아 군이 특수선형군 전체라는 것을 증명한다.
concepts:
  - liouvillian-extension
  - extension-of-a-discrete-valuation-ring
  - derivations-and-valuations
  - rosenlicht-theorem-on-liouvillian-solutions
  - riccati-equation-and-liouvillian-solutions
  - airy-equation-has-no-liouvillian-solutions
  - quadratic-potentials-with-liouvillian-solutions
  - airy-differential-galois-group
---

적분할 수 없는 함수가 있다면 풀 수 없는 미분방정식도 있을 것입니다. 다만 "푼다"는 말을 조금 넉넉하게 잡습니다. 초등함수뿐 아니라 이미 얻은 함수의 원시함수도, 그것이 초등함수이든 아니든 써도 된다고 합시다. 이렇게 만든 체가 [[liouvillian-extension|리우빌 확대]]입니다. 일계 선형 방정식은 언제나 이 안에서 풀리므로, 이 단원의 물음은 이계 방정식 $y'' = ry$에 대한 것입니다.

증명의 도구는 "무한대에서 얼마나 빨리 자라는가"를 재는 값매김입니다. [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]은 이 단원에서 유일하게 미분이 나오지 않는 항목으로, 자를 큰 체로 옮기는 방법을 줍니다. [[derivations-and-valuations|무한대의 값매김과 미분]]은 미분이 원소를 더 크게 만들지 않는다는 것을 보이고, 이것으로 [[rosenlicht-theorem-on-liouvillian-solutions|로젠리히트의 정리]]가 리우빌 확대의 탑을 한 칸씩 내려옵니다.

[[riccati-equation-and-liouvillian-solutions|리카티 방정식]]은 선형 방정식의 해를 로그 미분으로 바꾼 것입니다. 계수가 다항식이면 문제는 유리함수 하나를 찾는 일로 줄어듭니다. 그래서 [[airy-equation-has-no-liouvillian-solutions|에어리 방정식]] $y'' = zy$에 리우빌 해가 없다는 것은 차수의 홀짝을 세는 일이 되고, $y'' = (z^2 + c)y$에 [[quadratic-potentials-with-liouvillian-solutions|리우빌 해가 있는 것]]은 정확히 $c$가 홀수인 정수일 때라는 것도 부분분수로 나옵니다.

마지막 항목은 앞 단원의 [[differential-galois-group|미분 갈루아 군]]으로 돌아갑니다. 리우빌 해가 없다는 사실은 [[airy-differential-galois-group|에어리 방정식의 미분 갈루아 군]]이 $SL_2(\mathbb{C})$보다 작을 수 없다는 것을 뜻하고, 거꾸로 이 큰 군은 에어리 방정식의 해와 그 도함수 사이에 어떤 대수적인 관계도 없다는 것을 알려 줍니다.
