---
title: 마팅게일의 수렴
summary: 마팅게일이 거의 확실히 수렴하는 조건과 기댓값까지 따라가는 조건을 나누어 증명한다. 커지는 정보와 줄어드는 정보로 한 확률변수를 어림할 때의 극한을 구하고, 증분이 유계인 마팅게일과 조건부 보렐–칸텔리 보조정리를 다룬다.
concepts:
  - uniform-integrability
  - almost-sure-martingale-convergence
  - uniformly-integrable-martingales
  - levy-upward-theorem
  - martingales-with-bounded-increments
  - backward-martingale-convergence
---

앞 단원에서는 마팅게일을 정하고 멈추는 법을 배웠습니다. 이 단원에서는 시각을 끝없이 보냅니다. 물을 것은 둘입니다. 값이 어디론가 가는가, 그리고 기댓값도 함께 가는가? 두 물음의 답은 다릅니다.

둘째 물음에 필요한 말을 먼저 마련합니다. [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]는 큰 값이 기댓값에 이바지하는 몫을 한꺼번에 막을 수 있다는 성질을 정하고, 확률수렴하는 열에서 이것이 L¹ 수렴과 같은 말임을 보입니다.

첫째 물음의 답은 [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]입니다. 두 값 사이를 오가는 횟수를 세는 부등식은 실수의 열에 관한 것이므로 이미 있는 것을 그대로 쓰고, 앞 단원의 변환으로 기댓값을 막습니다. 두 답을 합친 것이 [[uniformly-integrable-martingales|고르게 적분가능한 마팅게일]]입니다. 이런 마팅게일은 한 확률변수를 점점 잘 어림하는 열이고, 아무 때나 멈추어도 공평합니다.

[[levy-upward-theorem|레비의 상향 정리]]는 거꾸로 어림에서 출발합니다. 정보가 커질 때 어림의 극한은 모든 정보를 합친 σ-대수에 대한 판입니다. 극한으로 얻었으므로 그 판이 있다는 것도 함께 증명됩니다.

기댓값의 조건이 없어도 말할 수 있는 것이 있습니다. [[martingales-with-bounded-increments|증분이 유계인 마팅게일과 조건부 보렐–칸텔리]]는 한 걸음의 크기만 막혀 있으면 거의 확실히 수렴하거나 위아래로 한없이 흔들리거나 둘 가운데 하나임을 보이고, 서로 영향을 주는 사건들이 끝없이 일어나는지를 가립니다.

마지막으로 정보가 줄어드는 쪽을 봅니다. [[backward-martingale-convergence|역방향 마팅게일의 수렴]]에서는 가장 자세한 어림이 처음에 있으므로 판의 열이면 다른 가정 없이 거의 확실히, 그리고 L¹ 수렴합니다.
