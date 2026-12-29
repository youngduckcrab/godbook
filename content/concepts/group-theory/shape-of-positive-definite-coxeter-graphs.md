---
title: 양의 정부호 콕세터 그래프의 모양
title_en: Shape of Positive Definite Coxeter Graphs
aliases: [연결된 양의 정부호 콕세터 그래프는 나무이다, 양의 정부호 콕세터 그래프의 특징은 많아야 하나, shape of connected positive definite Coxeter graphs]
kind: lemma
field: group-theory
msc: ["20F55", "05C05"]
level: undergrad
summary: "연결된 양의 정부호 콕세터 그래프는 나무이고, 표가 4 이상인 변과 차수가 3인 꼭짓점을 합해 많아야 하나이다. 표가 6 이상인 변이 있으면 꼭짓점은 둘뿐이다. 표 4가 있으면 Bₙ이나 F₄이고, 표가 모두 3이면 Aₙ, Dₙ, E₆, E₇, E₈ 가운데 하나이다."
requires: [positive-definite-coxeter-graph, lowering-labels-keeps-positive-definiteness, coxeter-graph, coxeter-matrix-and-coxeter-group, geometric-form-of-a-coxeter-matrix, admissible-unit-vectors, inner-product-space, trigonometric-values-and-pi-estimates, graph, graph-isomorphism, degree-and-handshake-lemma, components-of-a-graph, walk-and-path-in-a-graph, cycle-in-a-graph, tree, leaves-of-a-tree, unique-paths-in-a-tree, classification-of-connected-dynkin-diagrams]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.6절 Theorem p.12"
    checked: original
    note: "출처는 분류의 결과만 적고 증명은 다른 책으로 미룬다. 이 항목은 표를 낮추어 딘킨 도형의 분류에 쓰는 허용된 단위벡터의 열로 바꾸어 증명한다."
  - ref: singla-finite-coxeter-groups
    loc: "1.4절, Theorem 1.26 p.7–8, Theorem 1.27 p.8"
    checked: original
    note: "출처는 행렬식이 0 이어서 양의 정부호가 아닌 그래프의 목록을 적고, 이어서 분류의 결과를 적는다. 목록에서 분류를 얻는 과정은 적지 않는다. 목록의 C̃₂ 와, D̃_n 에서 꼭짓점이 다섯인 것이 반례 '특징이 두 군데인 그래프'와 '이웃이 넷인 꼭짓점'의 그래프이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.4 Coxeter subdiagrams, Figure 9, p.21"
    checked: original
    note: "표가 차례로 3, 5, 3 인 줄이 쌍곡공간의 콕세터 단체의 그래프로 나온다. 예시 '표 5 를 낮추어 얻는 것과 잃는 것'의 그래프이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬 $M$과 성분 $m(i, j)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 그래프 $\Gamma_M$과 표, 동형은 [[coxeter-graph|콕세터 그래프]], 양의 정부호와 목록의 그래프 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$, $\mathrm{F}_4$는 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]]의 것이다. 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 나무는 [[tree|나무와 숲]]의 것이다.

$M$은 크기가 $n \ge 1$인 콕세터 행렬이고, $\Gamma_M$은 연결되어 있고 양의 정부호라 하자. 다음이 성립한다.

1. (나무) $\Gamma_M$은 나무이고, 모든 꼭짓점의 차수는 $3$ 이하이다.
2. (큰 표) 표가 $6$ 이상인 변이 있으면 $n = 2$이다.
3. (특징은 많아야 하나) 표가 $4$ 이상인 변의 개수와 차수가 $3$인 꼭짓점의 개수의 합은 $1$ 이하이다.
4. (한 줄) 차수가 $3$인 꼭짓점이 없으면, $\{1, \dots, n\}$을 $v_1, \dots, v_n$으로 늘어놓아 $\{v_i, v_{i+1}\}$($1 \le i \le n - 1$)이 $\Gamma_M$의 변 전부가 되게 할 수 있다.
5. (표 $4$) 표가 $4$인 변이 있으면 $\Gamma_M$은 $\mathrm{B}_n$이나 $\mathrm{F}_4$와 동형이다.
6. (표가 모두 $3$) 모든 변의 표가 $3$이면(변이 없어도 된다) $\Gamma_M$은 $\mathrm{A}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$ 가운데 하나와 동형이다.
:::

:::english
Let $M$ be a Coxeter matrix of size $n\ge1$ whose Coxeter graph $\Gamma_M$ is connected and positive definite.

1. $\Gamma_M$ is a tree and all degrees are at most $3$.
2. If some label is $\ge6$, then $n=2$.
3. The number of edges with label $\ge4$ plus the number of vertices of degree $3$ is at most $1$.
4. If no vertex has degree $3$, the vertices can be listed as $v_1,\dots,v_n$ so that the edges are exactly $\{v_i,v_{i+1}\}$, $1\le i\le n-1$.
5. If some label is $4$, then $\Gamma_M$ is isomorphic to $\mathrm{B}_n$ or $\mathrm{F}_4$.
6. If all labels are $3$ (possibly there are no edges), then $\Gamma_M$ is isomorphic to $\mathrm{A}_n$, $\mathrm{D}_n$ or $\mathrm{E}_n$.
:::

## 직관

단순근을 단위벡터로 보면, 양의 정부호인 콕세터 그래프는 서로 둔각이나 직각을 이루며 일차독립인 벡터들의 배치도입니다. 이런 벡터를 한곳에 많이 모을 수는 없습니다. 한 벡터를 여러 벡터가 세게 밀면 자리가 모자랍니다. 그래서 그래프에 사이클이 없고, 한 꼭짓점에 붙은 변이 셋을 넘지 못하고, 큰 표나 갈림점 같은 특별한 곳이 두 군데 이상 있을 수 없습니다.

딘킨 도형을 분류할 때 이미 같은 논의를 했습니다. 거기서는 각이 네 가지뿐이었습니다. 표로 말하면 $2$, $3$, $4$, $6$입니다. 여기서는 표 $5$와 $7$ 이상도 나올 수 있습니다. 하지만 표를 낮추어도 양의 정부호라는 것을 압니다. 낯선 표를 바로 아래의 익숙한 표로 낮추면, 그래프의 모양은 그대로인 채 앞의 결과를 쓸 수 있습니다.

낮추면서 잃는 것도 있습니다. 표 $5$를 $4$로 낮추고 얻은 조건은 $5$에 대해서는 너무 너그럽습니다. 그래서 표가 $5$인 경우의 모양은 (4)까지만 말해 줍니다.

## 증명

:::idea
표 $5$는 $4$로, $6$보다 큰 표는 $6$으로 낮춥니다. 그러면 단순근이 허용된 단위벡터의 열이 되고, 그래프는 변하지 않습니다. 남은 일은 그 항목의 부등식을 통과한 나무를 목록의 그래프와 맞추는 것입니다. 가장 긴 경로를 잡아 줄과 가지를 찾습니다.
:::

:::hint
(4)에서 가장 긴 경로를 잡으세요. 경로 위의 꼭짓점의 이웃이 모두 경로 위에 있으면, 그래프가 연결되어 있으므로 경로가 전체입니다.
:::

:::hint
(6)에서 차수가 $3$인 꼭짓점 $z$의 이웃 $a$마다, $z$에서 $a$를 거쳐 가는 가장 긴 경로를 잡아 보세요. 세 이웃에서 얻은 세 경로가 $z$ 말고 다른 꼭짓점에서 만날 수 있을까요?
:::

:::proof
**준비.** [[lowering-labels-keeps-positive-definiteness|표를 낮추어도 양의 정부호이다]]의 (2)에 의해 모든 $m(i, j)$는 유한하다. $i \ne j$일 때
$$
m'(i, j) = \begin{cases} m(i, j) & (m(i, j) \le 4) \\ 4 & (m(i, j) = 5) \\ 6 & (m(i, j) \ge 6) \end{cases}
$$
로, $m'(i, i) = 1$로 둔다. 이것은 콕세터 행렬 $M'$이고 $m'(i, j) \le m(i, j)$이므로, 같은 항목의 (1)에 의해 $M'$은 양의 정부호이다. $m'(i, j) \ge 3$인 것은 정확히 $m(i, j) \ge 3$일 때이므로 $\Gamma_{M'}$과 $\Gamma_M$의 변은 같다.

양의 정부호 콕세터 그래프의 (2)에 의해 $B_{M'}$은 $\mathbb{R}^n$ 위의 내적이고, 이 내적에 대하여 $\alpha_1, \dots, \alpha_n$은 일차독립인 단위벡터이며 서로 다른 둘의 내적은 $0$ 이하이다. $i \ne j$이면
$$
\begin{aligned}
&4B_{M'}(\alpha_i, \alpha_j)^2 \\
&\quad = 4\bigl(\cos(\pi / m'(i, j))\bigr)^2
\end{aligned}
$$
이고, 이 값은 $m'(i, j) = 2, 3, 4, 6$에서 차례로 $0$, $1$, $2$, $3$이다($\cos(\pi/2) = 0$과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)). 따라서 $\alpha_1, \dots, \alpha_n$은 [[admissible-unit-vectors|허용된 단위벡터의 열]]의 허용열이고, 그 그래프의 변은 $\Gamma_M$의 변과 같으며, 변의 겹수는 표가 $3$이면 $1$, $4$나 $5$이면 $2$, $6$ 이상이면 $3$이다. 순서를 바꾸어 늘어놓아도 허용열이고 겹수는 그대로이다. 아래에서 허용열의 (2)–(8)은 그 항목의 번호이고, 그래프 $G$는 $\Gamma_M$에서 표를 잊은 것이다. $G$는 연결 그래프이다.

**(1)** 허용열의 (2)에 의해 $G$는 숲이고 연결 그래프이므로 나무이다. 차수는 허용열의 (3)이다.

**(2)** 표가 $6$ 이상인 변의 겹수는 $3$이므로 허용열의 (4)에 의해 $n = 2$이다.

**(3)** 표가 $4$ 이상인 것은 정확히 겹수가 $2$ 이상일 때이므로 허용열의 (6)이다.

**(4)** (1)에 의해 모든 차수가 $2$ 이하이다. $G$의 가장 긴 경로 $v_1, \dots, v_k$를 잡는다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)에 의해 경로의 길이는 $n - 1$ 이하이므로 있다). $k = 1$이면 변이 없고 $G$가 연결 그래프이므로 $n = 1$이다. $k \ge 2$이면 [[leaves-of-a-tree|나무의 잎]]의 (1)에 의해 $v_1$의 이웃은 $v_2$뿐이고 $v_k$의 이웃은 $v_{k-1}$뿐이다. $1 < i < k$이면 $v_i$의 이웃은 $v_{i-1}$과 $v_{i+1}$뿐이다. 따라서 $\{v_1, \dots, v_k\}$의 꼭짓점의 이웃은 모두 이 집합에 있고, [[components-of-a-graph|그래프의 연결 성분]]의 (4)의 (i)에 의해 이것이 꼭짓점 전체이다. 이웃을 모두 적었으므로 변은 잇따른 두 항을 잇는 것뿐이다.

**(5)** (3)에 의해 표가 $4$ 이상인 변은 이것 하나이고 차수가 $3$인 꼭짓점은 없다. (4)로 늘어놓고 표가 $4$인 변을 $\{v_p, v_{p+1}\}$, $q = n - p$라 하자. 나머지 변의 표는 $3$이다. $\alpha_{v_1}, \dots, \alpha_{v_n}$에 허용열의 (7)을 쓰면 $p = 1$이거나 $q = 1$이거나 $p = q = 2$이다. $p = q = 2$이면 $n = 4$이고 $v_i$를 $i$로 보내는 함수가 $\mathrm{F}_4$로의 동형사상이다. $q = 1$이면 표가 $4$인 변이 $\{v_{n-1}, v_n\}$이고 $v_i$를 $i$로 보내는 함수가 $\mathrm{B}_n$으로의 동형사상이다. $p = 1$이면 순서를 뒤집어 $q = 1$인 경우로 바꾼다.

**(6)** *차수가 $3$인 꼭짓점이 없을 때.* (4)의 $v_i$를 $i$로 보내면 $\mathrm{A}_n$으로의 동형사상이다.

*차수가 $3$인 꼭짓점 $z$가 있을 때.* (3)에 의해 $z$ 말고는 차수가 모두 $2$ 이하이다. $z$의 이웃 하나를 $a$라 하고, $z$에서 시작하고 둘째 꼭짓점이 $a$인 경로 가운데 가장 긴 것 $u_0 = z$, $u_1 = a$, $\dots$, $u_k$를 잡는다. $u_k$에 $u_{k-1}$이 아닌 이웃 $x$가 있다고 하자. $x$가 경로 위에 있으면 $x = u_i$인 $i \le k - 2$가 있고, $u_i$부터 $u_k$까지의 부분에 변 $\{u_k, u_i\}$를 붙이면 사이클이다([[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)). 이것은 $G$가 나무라는 데 어긋난다. $x$가 경로 위에 없으면 $x$를 붙여 더 긴 경로를 얻으므로 역시 모순이다. 따라서 $u_k$의 이웃은 $u_{k-1}$뿐이다. $1 \le i < k$이면 $u_i$의 차수가 $2$ 이하이므로 이웃은 $u_{i-1}$과 $u_{i+1}$뿐이다.

$z$의 세 이웃에서 이렇게 얻은 세 경로는 $z$에서만 만난다. $z$가 아닌 꼭짓점 $x$가 두 경로 위에 있으면, 두 경로에서 $z$부터 $x$까지의 부분은 둘째 꼭짓점이 다르므로 $z$에서 $x$로 가는 서로 다른 두 경로이다. 이것은 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 어긋난다. 세 경로가 지나는 꼭짓점의 이웃은 모두 세 경로 위에 있으므로, 그래프의 연결 성분의 (4)의 (i)에 의해 이것이 $G$의 꼭짓점 전체이고, 변은 세 경로가 지나는 변뿐이다.

세 경로의 길이를 $p - 1 \ge q - 1 \ge r - 1 \ge 1$이라 하자. 세 경로에서 $z$를 빼고 바깥 끝에서부터 늘어놓으면 $G$는 허용열의 (8)의 모양이고 겹수는 모두 $1$이다. 따라서 $(p, q, r)$는 $(p, 2, 2)$, $(3, 3, 2)$, $(4, 3, 2)$, $(5, 3, 2)$ 가운데 하나이고, $n = 1 + (p - 1) + (q - 1) + (r - 1)$이다.

- $(p, 2, 2)$이면 $n = p + 2 \ge 4$이다. $z$를 $n - 2$로, 길이가 $1$인 두 경로의 끝을 $n - 1$과 $n$으로, 길이가 $p - 1 = n - 3$인 경로의 꼭짓점을 $z$에 가까운 것부터 $n - 3, \dots, 1$로 보내면 $\mathrm{D}_n$으로의 동형사상이다. ($p = 2$이면 세 경로의 길이가 모두 $1$이고 $n = 4$이다.)
- $(p, 3, 2)$이고 $p = 3, 4, 5$이면 $n = p + 3$은 $6$, $7$, $8$이다. $z$를 $4$로, 길이가 $1$인 경로의 끝을 $2$로, 길이가 $2$인 경로의 꼭짓점을 $z$에 가까운 것부터 $3$, $1$로, 길이가 $p - 1 = n - 4$인 경로의 꼭짓점을 $z$에 가까운 것부터 $5, \dots, n$으로 보내면 $\mathrm{E}_n$으로의 동형사상이다. ($p = 3$이면 길이가 $2$인 두 경로 가운데 어느 쪽을 앞의 것으로 잡아도 된다.)
:::

## 예시와 반례

:::example[표 5 를 낮추어 얻는 것과 잃는 것]
한 줄로 늘어선 네 꼭짓점의 표가 차례로 $3$, $5$, $3$이라 합시다. $5$를 $4$로 낮추면 $\mathrm{F}_4$이므로 (1)–(4)의 어느 조건에도 걸리지 않습니다. 그러나 원래의 그래프는 양의 정부호가 아닙니다. $x = (1, 2, 2, 1)$에서
$$
\begin{aligned}
B(x, x) &= 1 + 4 + 4 + 1 - 2 - 2 \\
&\quad - 8\cos(\pi/5) \\
&= 6 - 8\cos(\pi/5)
\end{aligned}
$$
이고, $\cos(\pi/5) > \tfrac{3}{4}$이므로 이 값은 음수입니다. 표 $5$에는 더 날카로운 부등식이 따로 필요합니다.
:::

:::counterexample[특징이 두 군데인 그래프]
한 줄로 늘어선 세 꼭짓점의 두 변의 표가 모두 $4$이면 (3)에 어긋나므로 양의 정부호가 아닙니다. $x = (1, \sqrt{2}, 1)$에서 직접 셈해도
$$
B(x, x) = 1 + 2 + 1 - 2 - 2 = 0
$$
입니다.
:::

:::counterexample[이웃이 넷인 꼭짓점]
가운데 꼭짓점 하나에 네 꼭짓점이 표 $3$인 변으로 붙은 그래프는 (1)에 어긋납니다. 가운데에 $2$, 나머지에 $1$을 놓은 벡터에서 $B(x, x) = 4 + 4 - 4 \cdot 2 = 0$입니다.
:::

:::counterexample[연결을 빼면]
(3)은 연결된 그래프에서만 참입니다. $\mathrm{B}_2$ 두 개를 나란히 놓은 그래프는 연결 성분이 모두 양의 정부호이므로 양의 정부호이지만, 표가 $4$인 변이 두 개입니다. (2)도 그렇습니다. $\mathrm{I}_2(7)$ 옆에 외딴 점을 하나 놓으면 꼭짓점이 셋인데 표가 $7$인 변이 있습니다.
:::

## 확인 질문

:::check[증명에서 표 5 를 4 가 아니라 6 으로 올리지 않은 까닭은 무엇일까요?]
올리면 양의 정부호가 깨질 수 있기 때문입니다. $\mathrm{H}_3$은 양의 정부호이지만 $5$를 $6$으로 올리면 표가 $3$과 $6$인 한 줄이 되고, (2)에 의해 이것은 양의 정부호가 아닙니다. 양의 정부호가 유지되는 것은 낮출 때입니다.
:::

:::check[n 이 2 일 때 (1)–(6)은 무엇을 말할까요?]
변이 하나이고 표 $m$은 $3$ 이상의 정수입니다. $m = 3$이면 (6)에 의해 $\mathrm{A}_2$이고 $m = 4$이면 (5)에 의해 $\mathrm{B}_2$입니다. $m \ge 5$이면 (1)–(4)는 아무것도 더 막지 않습니다. 이것이 $\mathrm{I}_2(m)$입니다.
:::
