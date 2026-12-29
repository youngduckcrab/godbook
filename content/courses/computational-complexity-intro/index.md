---
title: 계산 복잡도 입문
title_en: Introduction to Computational Complexity
summary: 튜링 기계의 걸음 수와 칸 수로 문제의 어려움을 재고, 다항 시간에 풀 수 있는 문제와 답을 다항 시간에 확인할 수 있는 문제를 견주는 강의입니다. 쿡–레빈 정리와 NP 완전 문제들, 공간 복잡도, 위계 정리와 신탁, 회로와 무작위 계산을 증명과 함께 다룹니다.
level: undergrad
order: 75
track: 기초
requires: [ramsey-and-probabilistic-method, graph-theory-2, abstract-algebra, language-of-math, number-theory-intro, analysis-intro, combinatorics-and-graphs, group-actions-and-sylow, set-theory-size-order-choice, mathematical-logic-intro, computability-and-incompleteness, computability-2, automata-and-formal-languages, discrete-probability, primality-and-factoring]
status: in-progress
planned_units: []
---

지도의 나라들을 세 가지 색으로 칠하되 이웃한 나라끼리는 다른 색이 되게 하고 싶다고 해 봅시다. 누가 다 칠한 지도를 보여 주면, 이웃한 나라끼리 색이 다른지는 경계를 하나씩 보며 금방 확인할 수 있습니다. 그런데 빈 지도를 받아 직접 칠하려면 어떨까요? 모든 방법을 해 보면 언젠가는 답을 알지만, 나라가 백 개만 되어도 방법의 수가 $3^{100}$가지입니다. 답을 확인하는 일과 답을 찾는 일의 어려움이 정말로 다른지를 묻는 것이 이 강의의 중심에 있는 물음입니다.

물음에 답하려면 먼저 어려움을 재는 자가 있어야 합니다. 이 강의는 튜링 기계를 정의하고, 기계가 멈출 때까지의 걸음 수를 시간, 머리가 간 칸의 수를 공간으로 삼습니다. 입력의 길이의 다항식보다 많지 않은 걸음으로 풀리는 문제의 모임이 P이고, 주어진 답을 그만한 걸음으로 확인할 수 있는 문제의 모임이 NP입니다. 쿡–레빈 정리는 NP의 모든 문제가 논리식 하나를 참으로 만들 수 있는지를 묻는 문제로 바뀐다는 정리입니다. 여기에서 그래프와 수에 관한 많은 문제가 NP 안에서 가장 어려운 축에 든다는 것이 나옵니다.

뒤의 단원들은 다른 자로도 재어 봅니다. 공간으로 재면 비결정적인 기계와 결정적인 기계의 차이가 제곱 안에 들어옵니다. 시간을 더 주면 풀 수 있는 문제가 정말로 늘어난다는 위계 정리를 증명하고, 그 증명에 쓰인 방법만으로는 P와 NP를 가를 수 없다는 것도 봅니다. 마지막으로 회로와, 동전을 던지는 기계를 다룹니다.

**약속.** 수는 $0$ 이상인 정수입니다. 튜링 기계의 글자와 상태는 모두 정수이고, 빈칸 $\square$와 왼쪽 끝 기호 ${\blacktriangleright}$도 정해 둔 정수의 이름입니다. 기계는 그림 대신 전이표로 적습니다. 걸음 수의 어림에 $O$ 기호를 쓰지 않고 상수를 적습니다. "다항식으로 유계"는 어떤 수 $C$, $d$에 대해 늘 $C n^d + C$ 이하라는 뜻입니다.

**쓰는 것.** 단어와 언어는 오토마타와 형식언어 강의의 것이고, 기호열은 수리논리 입문의 것입니다. 집합과 함수, 유한집합의 세기, 귀납법과 정렬 원리, 거듭제곱의 계산도 앞 강의의 것을 인용합니다. 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다.

**다루지 않는 것.** 로그 인수까지 따지는 정밀한 위계 정리, 선형 가속, P 완전 문제, 근사 알고리즘과 PCP 정리, 대화형 증명과 IP = PSPACE, 회로의 크기를 아래에서 어림하는 정리(이를테면 깊이가 상수인 회로), 평균 복잡도와 암호, 비결정적 시간의 위계 정리, 튜링 환원의 일반론은 다루지 않습니다.

**출처.** 튜링 기계와 쿡–레빈 정리는 Isabelle의 AFP에 있는 Cook–Levin 형식 증명을, 시간과 공간의 모임은 Lean의 complexitylib와 Thomas Valentin의 강의 정리, Boaz Barak의 교재를 견주어 다시 썼습니다. 출처와 다르게 한 곳은 항목마다 출처 메모에 적습니다.
