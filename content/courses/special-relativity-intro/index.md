---
title: 특수상대성이론의 수학
title_en: Mathematics of Special Relativity
summary: 시간과 공간을 합친 벡터공간에 시간 쪽의 부호만 반대인 형식을 주고, 그 기하로 특수상대성이론을 읽는다. 벡터를 시간꼴·빛꼴·공간꼴로 나누고 뒤집힌 삼각부등식을 보이는 데서 시작해, 형식을 보존하는 로런츠 군을 부스트와 회전으로 분해한다. 움직이는 관찰자의 시간과 거리, 입자의 충돌, 전자기장을 같은 선형대수로 다룬다.
level: undergrad
order: 99
track: 대수
requires: [ordinary-differential-equations, abstract-algebra, analysis-intro, complex-numbers, language-of-math, differential-forms-and-stokes, differential-geometry-of-curves, differential-geometry-of-surfaces, group-theory-3, hyperbolic-geometry-intro, linear-algebra, linear-algebra-2, linear-algebra-3, matrix-groups-and-lie-algebras, modules-over-euclidean-domains, multivariable-analysis, multivariable-analysis-2, symmetry-of-plane-and-space, topology-2, topology-intro, riemann-integral, series-and-power-series, set-theory-size-order-choice, complex-linear-algebra, complex-analysis-3, homotopy-and-fundamental-group, group-theory-2, representation-theory-of-finite-groups, simplicial-homology-2, plane-algebraic-curves, vector-calculus, improper-integrals]
status: in-progress
planned_units: []
---

빛은 누가 재어도 같은 빠르기로 움직입니다. 이 한 문장을 받아들이면 움직이는 시계가 느리게 간다거나 움직이는 막대가 짧아진다는 말이 따라 나옵니다. 놀라운 말이지만 수학은 어렵지 않습니다. 시간과 공간을 묶은 벡터공간에 내적과 꼭 하나만 다른 형식을 주고, 내적공간에서 하던 일을 다시 하면 됩니다. 이 강의는 특수상대성이론을 그런 선형대수와 기하로 읽습니다.

앞의 두 단원이 바탕입니다. 민코프스키 형식에서는 벡터의 길이의 제곱이 음수일 수도 있어, 벡터가 시간꼴, 빛꼴, 공간꼴로 나뉩니다. 시간꼴 벡터에서는 코시–슈바르츠 부등식과 삼각부등식의 방향이 뒤집힙니다. 형식을 보존하는 행렬의 군이 로런츠 군이고, 시간 방향을 지키는 것은 부스트 하나와 공간의 직교변환 하나의 곱으로 쓰입니다. 그 뒤의 단원은 이것을 써서 움직이는 관찰자, 하늘의 모습, 가속하는 운동, 입자의 충돌, 전자기장을 살피고, 마지막으로 어느 점이 어느 점에 영향을 줄 수 있는지만으로 시공간의 구조가 얼마나 정해지는지를 묻습니다.

물리의 법칙은 정리로 싣지 않습니다. 에너지와 운동량이 보존된다거나 전하가 힘을 받는다는 것은 정의나 진술의 조건으로 적고, 정리는 그 조건에서 수학으로 따라 나오는 것만 말합니다. 예시에 나오는 수는 계산이 쉽도록 고른 것이고 실험에서 잰 값이 아닙니다.

약속은 다음과 같습니다. 빛의 빠르기가 $1$이 되도록 단위를 잡습니다. 점의 좌표는 시간을 맨 앞에 적어 $x = (x_0, \mathbf{x})$로 쓰고, 공간의 차원 $n$은 따로 정하지 않으면 $1$ 이상이면 무엇이든 되고, 전자기장처럼 $n = 3$에서만 하는 이야기에서는 그렇다고 적습니다. 형식은 시간 쪽에 빼기 부호를 붙여 $\eta(x, y) = -x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle$로 씁니다. 부호를 모두 반대로 잡는 책도 많으니 다른 글과 견줄 때에는 부호부터 살피기 바랍니다.

흔히 오해하는 것을 미리 적어 둡니다. 영벡터를 빛꼴에 넣는 책과 넣지 않는 책이 있고, 이 강의는 넣지 않습니다. "움직이면 질량이 커진다"는 말은 에너지를 질량이라고 부르던 때의 것이고, 이 강의에서 질량은 누가 재어도 같은 수입니다. 멀리 갔다가 돌아온 쌍둥이가 덜 늙는다는 이야기는 역설이 아니라 뒤집힌 삼각부등식입니다. 두 사람의 길은 하나는 곧고 하나는 꺾여 있어 처음부터 대등하지 않습니다.

선형대수학(내적공간, 직교행렬, 양의 정부호 행렬)과 군론의 첫걸음, 거리공간의 연속을 배웠다고 가정합니다. 뒤의 단원에서는 행렬 지수, 연립 미분방정식, 미분형식도 씁니다. 물리를 미리 알 필요는 없습니다. 내용은 Giulini 의 글 둘(출처 항목 `giulini-rich-structure-minkowski`, `giulini-algebraic-geometric-structures-sr`)과 Oblak 의 강의록(`oblak-lorentz-celestial-sphere`), Zakamska 의 강의록(`zakamska-special-relativity`)을 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 휘어진 시공간을 다루는 일반상대성이론, 에너지–운동량 텐서와 장의 에너지, 가속하는 전하가 내는 빛, 로런츠 군의 표현과 스핀, 양자장입니다.
