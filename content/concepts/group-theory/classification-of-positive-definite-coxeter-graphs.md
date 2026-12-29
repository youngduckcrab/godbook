---
title: 양의 정부호 콕세터 그래프의 분류
title_en: Classification of Positive Definite Coxeter Graphs
aliases: [연결된 양의 정부호 콕세터 그래프의 분류, 콕세터 그래프의 분류, classification of positive definite Coxeter graphs, Coxeter's classification]
kind: theorem
field: group-theory
msc: ["20F55", "15A63"]
level: undergrad
summary: "연결된 양의 정부호 콕세터 그래프는 Aₙ, Bₙ, Dₙ, E₆, E₇, E₈, F₄, H₃, H₄, I₂(m) 가운데 정확히 하나와 동형이다. 연결되지 않은 것은 연결 성분마다 이 가운데 하나이고, 성분의 형을 모은 것이 그래프를 동형까지 정한다."
requires: [positive-definite-coxeter-graph, lowering-labels-keeps-positive-definiteness, shape-of-positive-definite-coxeter-graphs, label-five-inequality, coxeter-graph, coxeter-matrix-and-coxeter-group, graph-isomorphism, components-of-a-graph, degree-and-handshake-lemma]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.6절 Theorem p.12, Table 3 p.13"
    checked: original
    note: "출처의 정리는 조건 (∗)을 만족하는 나누어지지 않는 콕세터 행렬의 그래프가 정확히 Table 3 의 것이라는 것이고, 목록의 그래프가 모두 조건을 만족한다는 것까지 담는다. 이 항목은 목록의 것뿐이라는 방향이다. 출처는 증명을 다른 책으로 미룬다."
  - ref: singla-finite-coxeter-groups
    loc: "1.4절, Theorem 1.25–1.26 p.7–8, Theorem 1.27 p.8"
    checked: original
    note: "Theorem 1.27 은 기약인 콕세터 군의 그래프로 분류를 적는다. 유한이라는 말은 문장에 없으나 유한 콕세터 군을 다루는 절에 있다. 증명은 적지 않는다. Theorem 1.26 의 Ẽ₆ 와 F̃₄ 가 예시 '그래프 하나를 판정하기'와 반례 '한 줄이지만 목록에 없는 것'의 그래프이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.3 Coxeter diagrams, Figure 7, p.20; 4.5 Coxeter simplexes, Theorem 29, p.21–23"
    checked: original
    note: "구면의 기약인 콕세터 단체의 그래프가 Figure 7 의 것이라는 부분이 이 정리에 해당한다. 출처의 증명의 줄거리는 꼭짓점 하나를 뺀 그래프가 이미 분류된 것이 되도록 하는 그래프를 차례로 늘어놓고 그람 행렬의 행렬식으로 가려내는 것이다. 이 항목은 딘킨 도형의 분류에 쓴 허용된 단위벡터의 열로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표가 붙은 그래프와 그 동형, 연결, 부분은 [[coxeter-graph|콕세터 그래프]], 양의 정부호와 목록의 그래프 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$, $\mathrm{F}_4$, $\mathrm{H}_n$, $\mathrm{I}_2(m)$, "형"은 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]]의 것이다. 연결 성분은 [[components-of-a-graph|그래프의 연결 성분]]의 것이다.

다음이 성립한다.

1. (연결된 것) 연결되어 있고 양의 정부호인 표가 붙은 그래프는 다음 가운데 정확히 하나와 동형이다.
   $$
   \begin{gathered}
   \mathrm{A}_n\ (n \ge 1), \quad \mathrm{B}_n\ (n \ge 2), \\
   \mathrm{D}_n\ (n \ge 4), \quad \mathrm{E}_6,\ \mathrm{E}_7,\ \mathrm{E}_8, \\
   \mathrm{F}_4, \quad \mathrm{H}_3,\ \mathrm{H}_4, \\
   \mathrm{I}_2(m)\ (m \ge 5)
   \end{gathered}
   $$
2. (일반적인 것) $\Gamma$가 양의 정부호인 표가 붙은 그래프이면, $\Gamma$의 모든 연결 성분 위의 부분은 (1)의 그래프 가운데 정확히 하나와 동형이다. $\Gamma'$도 양의 정부호인 표가 붙은 그래프라 하자. $\Gamma$와 $\Gamma'$이 동형인 것은 정확히, (1)의 그래프 $\mathrm{X}$마다 $\mathrm{X}$형인 연결 성분의 개수가 $\Gamma$와 $\Gamma'$에서 같을 때이다.
:::

:::english
1. A connected positive definite labelled graph is isomorphic to exactly one of $\mathrm{A}_n$ ($n\ge1$), $\mathrm{B}_n$ ($n\ge2$), $\mathrm{D}_n$ ($n\ge4$), $\mathrm{E}_6,\mathrm{E}_7,\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{H}_3,\mathrm{H}_4$, $\mathrm{I}_2(m)$ ($m\ge5$).
2. If $\Gamma$ is a positive definite labelled graph, the part of $\Gamma$ on each connected component is isomorphic to exactly one graph of (1). Two positive definite labelled graphs are isomorphic iff for every graph $\mathrm{X}$ of (1) they have the same number of components of type $\mathrm{X}$.
:::

## 직관

거울 사이의 각을 마음대로 주문할 수 있을 것 같지만, 받아들여지는 주문서는 적습니다. 조각으로 떨어지지 않는 주문서만 봅시다. 꼭짓점이 두 개일 때만 표를 마음대로 정할 수 있습니다. 거울 두 장은 어떤 각 $\pi/m$으로도 세울 수 있기 때문입니다. 세 장부터는 표 $6$ 이상이 사라지고, 다섯 장부터는 표 $5$도 사라집니다. 아홉 장부터 남는 것은 한 줄짜리 두 가지와 끝이 갈라진 한 가지뿐입니다.

딘킨 도형의 분류와 견주어 봅시다. 거기서는 처음부터 표가 $3$, $4$, $6$으로 한정되어 있었습니다. 그 제한을 풀었는데도 새로 들어온 것은 $\mathrm{H}_3$, $\mathrm{H}_4$와, $m = 6$이 아닌 $\mathrm{I}_2(m)$뿐입니다. 정오각형과 정이십면체의 대칭이 $5$를 데리고 들어왔지만, 네 번째 거울까지만 버팁니다.

## 증명

:::idea
꼭짓점의 개수와 가장 큰 표로 경우를 나눕니다. 모양의 보조정리가 표 $3$과 $4$를 끝까지 처리하고, 표 $5$에서는 한 줄이라는 것까지 알려 줍니다. 표 $5$의 부등식이 그 줄의 길이를 정합니다.
:::

:::hint
꼭짓점이 $3$개 이상이고 표가 $5$인 변이 있다고 하세요. 다른 변의 표는 얼마일까요? 차수가 $3$인 꼭짓점은 있을까요?
:::

:::proof
**(1)** 표가 붙은 그래프는 어떤 콕세터 그래프와 동형이므로(콕세터 그래프의 (2)) $\Gamma = \Gamma_M$이고 $M$의 크기가 $n \ge 1$이라 하자. 양의 정부호 콕세터 그래프의 (5)에 의해 목록의 서로 다른 그래프는 동형이 아니므로, 목록의 하나와 동형임을 보이면 된다. [[lowering-labels-keeps-positive-definiteness|표를 낮추어도 양의 정부호이다]]의 (2)에 의해 표는 모두 $3$ 이상인 정수이다.

*$n = 1$일 때.* 변이 없으므로 $\mathrm{A}_1$이다.

*$n = 2$일 때.* 연결되어 있으므로 변 $\{1, 2\}$가 있다. 표 $m$이 $3$이면 $\mathrm{A}_2$, $4$이면 $\mathrm{B}_2$, $5$ 이상이면 $\mathrm{I}_2(m)$이다.

*$n \ge 3$일 때.* [[shape-of-positive-definite-coxeter-graphs|양의 정부호 콕세터 그래프의 모양]]의 (2)에 의해 표는 $3$, $4$, $5$뿐이다. 표가 모두 $3$이면 같은 항목의 (6)에 의해 $\mathrm{A}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$ 가운데 하나와 동형이고, 표가 $4$인 변이 있으면 (5)에 의해 $\mathrm{B}_n$이나 $\mathrm{F}_4$와 동형이다.

남은 것은 표가 $5$인 변이 있는 경우이다. 같은 항목의 (3)에 의해 다른 변의 표는 모두 $3$이고 차수가 $3$인 꼭짓점은 없다. 같은 항목의 (4)로 꼭짓점을 $v_1, \dots, v_n$으로 늘어놓고, 표가 $5$인 변을 $\{v_p, v_{p+1}\}$, $q = n - p$라 하자. 필요하면 순서를 뒤집어 $p \le q$라 해도 된다. $m_1(i, j) = m(v_i, v_j)$로 정한 콕세터 행렬 $M_1$의 콕세터 그래프는 $\Gamma_M$과 동형이므로 $M_1$도 양의 정부호이고(양의 정부호 콕세터 그래프의 (1)), $M_1$은 [[label-five-inequality|표가 5 인 변의 부등식]]의 (2)의 모양이다. 그 항목의 (2)와 (3)에 의해 $p = 1$이고 $q$는 $1$, $2$, $3$ 가운데 하나이다. $n \ge 3$이므로 $n = 1 + q$는 $3$이나 $4$이고, 표가 $5$인 변은 $\{v_1, v_2\}$이다. $v_i$를 $i$로 보내면 $\mathrm{H}_n$으로의 동형사상이다.

**(2)** 양의 정부호 콕세터 그래프의 (3)에 의해 $\Gamma$의 연결 성분 위의 부분은 양의 정부호이고 연결되어 있으므로 앞의 주장은 (1)이다. $f$가 $\Gamma$에서 $\Gamma'$으로의 동형사상이면 $f$는 연결 성분을 연결 성분으로 일대일로 옮기고(그래프의 연결 성분의 (6)), 그 위의 부분끼리의 동형사상을 준다. 따라서 형마다 개수가 같다. 거꾸로 형마다 개수가 같으면, 두 그래프의 연결 성분을 형이 같은 것끼리 짝지을 수 있다. 짝마다 동형사상을 하나씩 잡아 합치면 꼭짓점 집합 사이의 전단사이고, 변은 모두 한 연결 성분 안에 있으므로(그래프의 연결 성분의 (3)의 (ii)) 이것은 $\Gamma$에서 $\Gamma'$으로의 동형사상이다.
:::

## 예시와 반례

:::example[꼭짓점의 개수마다 세어 보기]
(1)의 그래프 가운데 꼭짓점이 $n$개인 것은 다음과 같습니다.

| $n$ | 그래프 |
|---|---|
| $1$ | $\mathrm{A}_1$ |
| $2$ | $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{I}_2(m)$ |
| $3$ | $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{H}_3$ |
| $4$ | $\mathrm{A}_4$, $\mathrm{B}_4$, $\mathrm{D}_4$, $\mathrm{F}_4$, $\mathrm{H}_4$ |
| $5$ | $\mathrm{A}_5$, $\mathrm{B}_5$, $\mathrm{D}_5$ |
| $6, 7, 8$ | $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$ |
| $9$ 이상 | $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$ |
:::

:::example[그래프 하나를 판정하기]
갈림점 하나에서 꼭짓점이 $2$개씩인 가지 셋이 뻗은, 표가 모두 $3$인 그래프를 봅시다. 꼭짓점은 $7$개입니다. 목록에서 꼭짓점이 $7$개이고 갈림점이 있는 것은 $\mathrm{D}_7$과 $\mathrm{E}_7$이고, 둘 다 갈림점의 이웃 가운데 차수가 $1$인 것이 있습니다. 이 그래프에는 그런 이웃이 없으므로 양의 정부호가 아닙니다. 가지의 바깥 끝부터 $1$, $2$를, 갈림점에 $3$을 놓은 벡터에서 $B(x, x) = 24 - 24 = 0$이 되는 것으로도 확인됩니다.
:::

:::counterexample[한 줄이지만 목록에 없는 것]
표가 차례로 $3$, $4$, $3$, $3$인 한 줄은 꼭짓점이 $5$개이고 $\mathrm{F}_4$에 점 하나를 더 붙인 것입니다. 표가 $4$인 변이 있으므로 목록에 있다면 $\mathrm{B}_5$여야 하는데, 표가 $4$인 변이 줄의 끝에 있지 않습니다. 그래서 양의 정부호가 아닙니다. $x = (\sqrt{2}, 2\sqrt{2}, 3, 2, 1)$에서 $B(x, x) = 0$입니다.
:::

## 확인 질문

:::check[이 정리만으로 E₈이 양의 정부호라고 말할 수 있을까요?]
없습니다. (1)은 양의 정부호이면 목록 안에 있다는 것입니다. 목록 안의 그래프가 정말 양의 정부호인지는 그래프마다 따로 확인할 일입니다. 이 정리는 후보를 걸러 낼 뿐이고, 남은 후보가 조건을 만족한다고 보증하지 않습니다.
:::

:::check[꼭짓점이 셋인 양의 정부호 콕세터 그래프는 연결되지 않은 것까지 세면 몇 가지 꼴일까요?]
연결된 것은 많아야 $\mathrm{A}_3$, $\mathrm{B}_3$, $\mathrm{H}_3$입니다. 연결 성분의 꼭짓점이 $2$개와 $1$개이면 $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{I}_2(m)$ 가운데 하나에 $\mathrm{A}_1$을 더한 것이고, 모두 떨어져 있으면 $\mathrm{A}_1$ 셋입니다. $m$이 끝없이 많으므로 전체는 무한히 많지만, 연결된 것만 보면 셋을 넘지 않습니다.
:::
