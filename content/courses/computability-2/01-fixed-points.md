---
title: 고정점 정리와 자기 표기
summary: 부분 재귀 함수를 정할 때 그 함수의 표기를 미리 아는 것처럼 써도 된다는 클리니의 고정점 정리를 증명하고 쓴다. 먼저 수 e 가 정하는 계산 가능 열거 집합 dmn(e) 를 정하고, 고정점 정리와 매개변수가 있는 꼴을 증명한다. 그것으로 자기 자신의 표기를 값으로 내는 함수와 자기 자신에서만 정의되는 함수를 만들고, 라이스 정리를 다르게 증명하며, 가장 작은 번호를 끝없이 많이 찾는 방법도, 계산 가능 열거 집합의 수에서 특성함수의 수를 얻는 방법도 없다는 것을 보인다.
concepts:
  - domain-of-a-numbered-partial-function
  - kleene-fixed-point-theorem
  - fixed-points-with-parameters
  - self-referential-partial-recursive-functions
  - rice-theorem-by-fixed-points
  - least-notations-have-no-infinite-ce-subset
  - no-uniform-decision-from-notations
---

앞 강의 "계산 가능성과 불완전성 정리"의 4단원과 5단원에서 수 $e$는 $1$자리 부분 재귀 함수 $\llbracket e \rrbracket_1$의 이름표가 되었고, 이름표를 자기 자신에게 넣어 보는 대각선 논법으로 정지 문제와 라이스 정리를 얻었습니다. 논법을 쓸 때마다 "이 부분함수의 표기를 $e$라 하고 $e$에서 값을 보자"는 말을 되풀이했습니다. 이 단원은 그 말을 정리 하나로 만들어 둡니다. 앞 강의의 1단원부터 5단원까지를 먼저 읽습니다.

[[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]은 $\llbracket e \rrbracket_1$이 정의되는 수 전체를 $\operatorname{dmn}(e)$로 씁니다. 계산 가능 열거 집합은 정확히 어떤 $\operatorname{dmn}(e)$이므로, 수 $e$는 집합의 이름표이기도 합니다. 여기서 가장 많이 쓰게 될 것은 (4)입니다. 매개변수 $\vec{a}$가 있는 재귀 관계로 집합을 정하면, $\vec{a}$에서 그 집합의 수를 내는 원시 재귀 함수가 있습니다. 집합을 하나씩 만드는 대신 한꺼번에 만드는 도구입니다.

[[kleene-fixed-point-theorem|클리니의 고정점 정리]]가 이 단원의 중심입니다. $g(x, y)$가 부분 재귀 함수이면 $\llbracket e \rrbracket_1(y) = g(e, y)$인 표기 $e$가 있습니다. 부분 재귀 함수를 정하면서 자기 자신의 표기를 $x$ 자리에 써도 된다는 뜻입니다. 재귀 함수 $f$로 말하면 $e$와 $f(e)$가 같은 부분함수를 정하는 $e$가 있다는 것이고, 이런 $e$를 $f$의 표기 고정점이라 부릅니다. $f(e) = e$라는 말은 아닙니다. 이 정리는 재귀 정리라고도 불리지만, 이 사이트의 [[recursion-theorem|재귀 정리]]는 재귀적으로 정한 함수가 하나 있다는 다른 정리입니다. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]는 $g$가 매개변수를 더 가질 때 $e$를 매개변수의 원시 재귀 함수로 고르게 얻습니다.

[[self-referential-partial-recursive-functions|자기 표기를 쓰는 부분 재귀 함수]]는 고정점 정리를 바로 써 본 것입니다. 어떤 입력에서나 자기 표기를 내는 함수, 정의역이 $\{e\}$인 $\llbracket e \rrbracket_1$, 자기 호출로 쓴 계승이 나옵니다. 정의역이 $\{e\}$인 예에서는 정지 집합 $\mathrm{K}$에 대해 새로 알게 되는 것이 있습니다. 같은 부분함수를 정하는 두 수 가운데 하나는 $\mathrm{K}$에 들고 다른 하나는 들지 않을 수 있습니다. 그래서 $\mathrm{K}$는 라이스 정리가 다루는 종류의 집합이 아닙니다.

나머지 세 항목은 고정점 정리로 "없다"를 증명합니다. [[rice-theorem-by-fixed-points|고정점 정리로 보는 라이스 정리]]는 집합의 안과 밖을 맞바꾸는 함수에 표기 고정점이 없다는 것만으로 라이스 정리를 다시 얻습니다. [[least-notations-have-no-infinite-ce-subset|부분 재귀 함수의 가장 작은 번호 전체]]는 부분함수마다 가장 작은 번호만 남긴 집합에서 원소를 끝없이 많이 찾아 주는 재귀 함수가 없다는 것을 보입니다. [[no-uniform-decision-from-notations|특성함수의 표기를 얻는 방법은 없다]]는 $\operatorname{dmn}(e)$가 결정가능 집합이라는 것을 알아도 $e$에서 그 특성함수의 표기를 계산할 수는 없다는 정리입니다. $\operatorname{dmn}(e)$가 $\emptyset$이거나 $\{0\}$인 $e$만 보아도 그렇습니다.

세 증명의 모양은 닮았습니다. 있을 수 없다고 보이려는 함수가 있다고 하고, 고정점 정리가 주는 표기 $e$에서 그 함수가 무슨 값을 내는지 따져 모순을 얻습니다. 자기 자신을 가리키는 표기를 매번 새로 만들지 않아도 되므로 증명이 짧아집니다.
