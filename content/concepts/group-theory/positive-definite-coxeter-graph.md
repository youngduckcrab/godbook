---
title: 양의 정부호 콕세터 그래프
title_en: Positive Definite Coxeter Graph
aliases: [양의 정부호 콕세터 행렬, 양의 정부호 콕세터 그래프의 목록, A_n형 콕세터 그래프, B_n형 콕세터 그래프, D_n형 콕세터 그래프, H_3형 콕세터 그래프, H_4형 콕세터 그래프, I_2(m)형 콕세터 그래프, positive definite Coxeter graph, positive definite Coxeter matrix]
kind: definition
field: group-theory
msc: ["20F55", "15A63"]
level: undergrad
summary: "콕세터 행렬의 쌍선형 형식이 영이 아닌 벡터마다 양수를 내면 그 콕세터 그래프가 양의 정부호라 한다. 이것은 연결 성분마다 따로 살피면 된다. 이름을 붙인 연결 그래프 A, B, D, E, F, H, I₂(m)의 목록을 정하고, 목록의 서로 다른 그래프가 동형이 아님을 보인다."
requires: [coxeter-graph, coxeter-matrix-and-coxeter-group, coxeter-system, dihedral-reflection-root-systems, geometric-form-of-a-coxeter-matrix, positive-definite-matrix, quadratic-form, inner-product-space, norm-in-inner-product-space, graph, graph-isomorphism, degree-and-handshake-lemma, components-of-a-graph, finite-sum-of-reals, finite-set, classification-of-connected-dynkin-diagrams]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.3절, 행렬을 정하는 식 (1.1) p.5–6; 1.4절, Definition 1.22 p.6, Dynkin+ 그래프의 목록 p.7"
    checked: original
    note: "Definition 1.22 는 그래프에 딸린 행렬이 양의 정부호일 때 그래프가 양의 정부호라 한다. 출처는 이 항목의 목록을 Dynkin+ 라 부른다. 목록의 그림에는 꼭짓점의 번호가 붙어 있지 않고, 이 항목은 이 사이트의 딘킨 도형의 번호를 따랐다."
  - ref: geck-malle-reflection-groups
    loc: "2.4절의 조건 (∗)과 2.5절 p.12, Table 3 p.13"
    checked: original
    note: "Table 3 이 이 항목의 목록과 같은 그래프들이다. 꼭짓점의 번호는 B_n, D_n 에서 다르다. 2.5절은 행렬이 나누어지면 공간이 직합으로 나누어진다고 적는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절 Figure 2.1, p.14"
    checked: original
    note: "기약인 유한 콕세터 군의 그래프로 이 항목의 목록과 같은 것을 그린다. I₂(m)은 m ≥ 5 로 둔다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.3 Coxeter diagrams, Figure 7, p.20; 4.4 Coxeter subdiagrams, Figure 8, p.21; 4.5 Coxeter simplexes, Remark 31, p.23–24"
    checked: original
    note: "Figure 7 이 구면의 콕세터 단체의 그래프로 그린 같은 목록이고, 두 꼭짓점의 표를 5 이상으로 두는 까닭도 적혀 있다. 이름은 Remark 31 에 있다. Figure 8 의 다각형 가운데 꼭짓점이 셋인 것이 반례 '삼각형'의 그래프이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬 $M$과 성분 $m(i, j)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 표가 붙은 그래프, 그 동형과 부분, 콕세터 그래프 $\Gamma_M$은 [[coxeter-graph|콕세터 그래프]], $V_M = \mathbb{R}^n$, 단순근 $\alpha_i$, 형식 $B_M$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식]]의 것이다. 연결 성분은 [[components-of-a-graph|그래프의 연결 성분]], 양의 정부호 행렬은 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. $n$은 $1$ 이상인 정수이다.

**양의 정부호.** $M$이 크기가 $n$인 콕세터 행렬이고 $A_M$이 $(i, j)$ 성분이 $B_M(\alpha_i, \alpha_j)$인 $n \times n$ 대칭행렬이라 하자. $M$과 $\Gamma_M$이 **양의 정부호**(positive definite)인 것은 정확히 $A_M$이 양의 정부호일 때, 곧 $x \ne 0$인 모든 $x \in V_M$에서 $B_M(x, x) > 0$일 때이다. $x = x_1\alpha_1 + \cdots + x_n\alpha_n$이면
$$
\begin{aligned}
B_M(x, x) &= \sum_{i=1}^{n} \sum_{j=1}^{n} b_{ij} x_i x_j, \\
b_{ij} &= B_M(\alpha_i, \alpha_j)
\end{aligned}
$$
이다. 일반적으로 표가 붙은 그래프가 **양의 정부호**인 것은 정확히 그것이 양의 정부호인 어떤 $\Gamma_M$과 동형일 때이다.

**목록의 그래프.** 다음을 콕세터 그래프의 **목록**이라 한다. 모두 꼭짓점 집합이 $\{1, \dots, n\}$인 표가 붙은 그래프이다. 이름의 아래 숫자는 꼭짓점의 개수이고, 따로 적지 않은 변의 표는 $3$이다.

- $\mathrm{A}_n$($n \ge 1$): 변은 $\{i, i+1\}$($1 \le i \le n - 1$)이다.
- $\mathrm{B}_n$($n \ge 2$): 변은 $\{i, i+1\}$($1 \le i \le n - 1$)이고, $\{n - 1, n\}$의 표는 $4$이다.
- $\mathrm{D}_n$($n \ge 4$): 변은 $\{i, i+1\}$($1 \le i \le n - 2$)과 $\{n - 2, n\}$이다.
- $\mathrm{E}_n$($n = 6, 7, 8$): 변은 $\{1, 3\}$, $\{2, 4\}$와 $\{i, i+1\}$($3 \le i \le n - 1$)이다.
- $\mathrm{F}_4$: 변은 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$이고, $\{2, 3\}$의 표는 $4$이다.
- $\mathrm{H}_n$($n = 3, 4$): 변은 $\{i, i+1\}$($1 \le i \le n - 1$)이고, $\{1, 2\}$의 표는 $5$이다.
- $\mathrm{I}_2(m)$($m \ge 5$는 정수): 변은 $\{1, 2\}$ 하나이고, 표는 $m$이다.

그래프가 이 가운데 $\mathrm{X}$와 동형이면 그래프와, 그것이 $\Gamma_M$일 때 $M$과 $M$의 [[coxeter-system|콕세터 계]]가 **$\mathrm{X}$형**이라 한다. 그래프의 이름 $\mathrm{I}_2(m)$은 $m \ge 5$에서만 쓴다. [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 $\Phi(\mathrm{I}_2(m))$은 $m \ge 2$에서 정한 기호이다. 변이 하나인 두 점의 그래프는 표가 $3$이면 $\mathrm{A}_2$, $4$이면 $\mathrm{B}_2$이다.

다음이 성립한다. $M$은 크기가 $n$인 콕세터 행렬이다.

1. (동형) $\Gamma_{M'}$이 $\Gamma_M$과 동형이면, $M'$이 양의 정부호인 것은 정확히 $M$이 양의 정부호일 때이다.
2. (내적) $M$이 양의 정부호인 것은 정확히 $B_M$이 $V_M$ 위의 [[inner-product-space|내적]]일 때이다. 이때 $\alpha_1, \dots, \alpha_n$은 이 내적에 대하여 일차독립인 단위벡터이고, $i \ne j$이면 $B_M(\alpha_i, \alpha_j) \le 0$이다.
3. (연결 성분) $\Gamma_M$이 양의 정부호인 것은 정확히, $\Gamma_M$의 모든 연결 성분 $C$에서 $C$ 위의 부분이 양의 정부호일 때이다.
4. (꼭짓점이 둘 이하) $n = 1$이면 $M$은 양의 정부호이다. $n = 2$이면 $M$이 양의 정부호인 것은 정확히 $m(1, 2)$가 유한할 때이다.
5. (겹치지 않는다) 목록의 그래프는 모두 연결되어 있고, 목록의 서로 다른 두 그래프는 동형이 아니다.
:::

:::english
Let $M$ be a Coxeter matrix of size $n\ge1$ with form $B_M$ on $V_M=\mathbb{R}^n$ and matrix $A_M=(B_M(\alpha_i,\alpha_j))$. $M$ and $\Gamma_M$ are **positive definite** if $A_M$ is, i.e. $B_M(x,x)>0$ for all $x\neq0$. A labelled graph is positive definite if it is isomorphic to a positive definite $\Gamma_M$.

**Named graphs** (vertices $\{1,\dots,n\}$; unmentioned labels are $3$): $\mathrm{A}_n$ ($n\ge1$) a path; $\mathrm{B}_n$ ($n\ge2$) a path with label $4$ on $\{n-1,n\}$; $\mathrm{D}_n$ ($n\ge4$) with edges $\{i,i+1\}$, $i\le n-2$, and $\{n-2,n\}$; $\mathrm{E}_n$ ($n=6,7,8$) with edges $\{1,3\},\{2,4\}$ and $\{i,i+1\}$, $3\le i\le n-1$; $\mathrm{F}_4$ a path with label $4$ on $\{2,3\}$; $\mathrm{H}_n$ ($n=3,4$) a path with label $5$ on $\{1,2\}$; $\mathrm{I}_2(m)$ ($m\ge5$) one edge with label $m$.

1. Positive definiteness depends only on the isomorphism class of $\Gamma_M$.
2. $M$ is positive definite iff $B_M$ is an inner product; then the $\alpha_i$ are linearly independent unit vectors with pairwise inner products $\le0$.
3. $\Gamma_M$ is positive definite iff the part on each connected component is.
4. If $n=1$, $M$ is positive definite; if $n=2$, it is so iff $m(1,2)$ is finite.
5. All named graphs are connected, and distinct ones are not isomorphic.
:::

## 직관

콕세터 행렬은 거울 사이의 각을 요구하는 주문서입니다. $i$번째와 $j$번째 거울의 각이 $\pi/m(i, j)$가 되도록 거울 $n$장을 세워 달라는 것입니다. 거울에 수직인 단위벡터로 말하면 $n$개의 벡터의 내적을 모두 지정한 셈입니다. 그런 벡터가 있을까요? 내적을 아무렇게나 지정하면 자기 자신과의 내적이 음수인 벡터가 나와 버립니다. 양의 정부호는 이런 일이 없다는 조건이고, 그때는 주문한 벡터들이 정말 내적공간에 놓입니다.

이 조건은 그래프가 클수록, 표가 클수록 지키기 어렵습니다. 꼭짓점이 늘고 표가 커질수록 서로 밀어내는 벡터가 많아지고 더 세게 밀어내기 때문입니다. 일차독립인 채로 둘씩 직각이나 둔각을 이루며 버틸 자리가 모자라게 됩니다.

목록의 그래프를 그림으로 그리면 다음과 같습니다. 선 위의 숫자는 표이고, 점에 붙은 작은 숫자는 번호입니다.

$$
\begin{aligned}
\mathrm{A}_n &: \ \underset{1}{\bullet} - \underset{2}{\bullet} - \cdots - \underset{n}{\bullet} \\
\mathrm{B}_n &: \ \underset{1}{\bullet} - \cdots - \underset{n-1}{\bullet} \overset{4}{-\!\!\!-} \underset{n}{\bullet} \\
\mathrm{D}_n &: \ \underset{1}{\bullet} - \cdots - \underset{n-2}{\bullet} \!\! \begin{array}{l} {}^{\diagup} \ \underset{n-1}{\bullet} \\ {}_{\diagdown} \ \underset{n}{\bullet} \end{array} \\
\mathrm{E}_n &: \ \underset{1}{\bullet} - \underset{3}{\bullet} - \underset{4}{\overset{\overset{\textstyle\overset{2}{\bullet}}{|}}{\bullet}} - \underset{5}{\bullet} - \cdots - \underset{n}{\bullet} \\
\mathrm{F}_4 &: \ \underset{1}{\bullet} - \underset{2}{\bullet} \overset{4}{-\!\!\!-} \underset{3}{\bullet} - \underset{4}{\bullet} \\
\mathrm{H}_3 &: \ \underset{1}{\bullet} \overset{5}{-\!\!\!-} \underset{2}{\bullet} - \underset{3}{\bullet} \\
\mathrm{H}_4 &: \ \underset{1}{\bullet} \overset{5}{-\!\!\!-} \underset{2}{\bullet} - \underset{3}{\bullet} - \underset{4}{\bullet} \\
\mathrm{I}_2(m) &: \ \underset{1}{\bullet} \overset{m}{-\!\!\!-} \underset{2}{\bullet}
\end{aligned}
$$

이름은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 것과 맞추었습니다. 화살표가 없으므로 $\mathrm{B}_n$과 $\mathrm{C}_n$은 하나가 되고, $\mathrm{G}_2$는 $\mathrm{I}_2(6)$이 됩니다. $\mathrm{H}_3$, $\mathrm{H}_4$와 나머지 $\mathrm{I}_2(m)$은 딘킨 도형에 없던 것입니다.

## 증명

:::idea
(1)은 좌표의 순서를 바꾸는 일이고, (3)은 서로 다른 연결 성분의 단순근이 직교한다는 데서 나옵니다. (5)는 꼭짓점의 수, 가장 큰 표, 그 표가 붙은 변의 자리, 차수가 $3$인 꼭짓점을 차례로 견줍니다.
:::

:::hint
(3)에서 $x$를 연결 성분마다 한 조각씩 $x = x^{(1)} + \cdots + x^{(r)}$로 나누어 보세요. 서로 다른 조각의 $B_M$의 값은 얼마일까요?
:::

:::proof
$B_M$은 쌍선형이므로 $B_M(x, x)$의 식이 나온다. $A_M$이 대칭이고 $q_{A_M}(x) = B_M(x, x)$라는 것은 콕세터 행렬의 쌍선형 형식의 (1)이다. 따라서 정의의 두 표현은 같다.

**(1)** 콕세터 그래프의 (2)에 의해 $M'$의 크기는 $n$이고, 모든 $i$, $j$에서 $m'(i, j) = m(\rho(i), \rho(j))$인 치환 $\rho$가 있다. $\alpha_i$를 $\alpha_{\rho(i)}$로 보내는 선형사상 $P : \mathbb{R}^n \to \mathbb{R}^n$은 기저를 기저로 보내므로 전단사이고, $B_{M'}(\alpha_i, \alpha_j) = B_M(P\alpha_i, P\alpha_j)$이다. 쌍선형이므로 모든 $x$에서 $B_{M'}(x, x) = B_M(Px, Px)$이고, $x \ne 0$인 것은 정확히 $Px \ne 0$일 때이다. 이로써 (1)이 나온다. 또 표가 붙은 그래프의 양의 정부호가 $\Gamma_M$에서는 처음 정의와 같다는 것도 나온다.

**(2)** 앞의 것은 양의 정부호 행렬의 (7)이다. $\alpha_1, \dots, \alpha_n$은 기저이고 $B_M(\alpha_i, \alpha_i) = 1$이며, $i \ne j$이면 $B_M(\alpha_i, \alpha_j) \le 0$이다(콕세터 행렬의 쌍선형 형식의 (1)).

**(3)** $C_1, \dots, C_r$을 $\Gamma_M$의 연결 성분이라 하자. $C_k$의 원소를 작은 것부터 $i_1 < \cdots < i_c$로 늘어놓고 $m_k(p, q) = m(i_p, i_q)$로 두면, 이것은 콕세터 행렬 $M_k$이고 $p$를 $i_p$로 보내는 함수는 $\Gamma_{M_k}$에서 $C_k$ 위의 부분으로의 동형사상이다. $y \in \mathbb{R}^c$에 $x = y_1\alpha_{i_1} + \cdots + y_c\alpha_{i_c}$를 대응시키면 $B_{M_k}(y, y) = B_M(x, x)$이고, $y \ne 0$이면 $x \ne 0$이다. 따라서 $M$이 양의 정부호이면 $M_k$도 그렇다. 거꾸로 모든 $M_k$가 양의 정부호이고 $x \ne 0$이라 하자. $x = x^{(1)} + \cdots + x^{(r)}$로 쓰는데, $x^{(k)}$는 $x$의 항 $x_i\alpha_i$ 가운데 $i \in C_k$인 것의 합이다. $i \in C_k$, $j \in C_l$, $k \ne l$이면 변이 없으므로 $m(i, j) = 2$이고 $B_M(\alpha_i, \alpha_j) = 0$이다. 따라서
$$
\begin{aligned}
B_M(x, x) &= B_M(x^{(1)}, x^{(1)}) + \cdots \\
&\quad + B_M(x^{(r)}, x^{(r)})
\end{aligned}
$$
이다. 각 항은 $0$ 이상이고, $x^{(k)} \ne 0$인 $k$가 있어 그 항은 양수이다.

**(4)** $n = 1$이면 $B_M(x, x) = x_1^2$이다. $n = 2$이고 $m(1, 2)$가 유한하면 콕세터 행렬의 쌍선형 형식의 (3)의 (i)에 의해 $x \ne 0$에서 $B_M(x, x) > 0$이다. $m(1, 2) = \infty$이면 $B_M(\alpha_1 + \alpha_2, \alpha_1 + \alpha_2) = 1 - 1 - 1 + 1 = 0$이므로 양의 정부호가 아니다.

**(5)** *연결.* $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{F}_4$, $\mathrm{H}_n$, $\mathrm{I}_2(m)$에서는 잇따른 번호가 모두 이어져 있다. $\mathrm{D}_n$에서는 $1, \dots, n - 1$이 차례로 이어져 있고 $n$은 $n - 2$와 이어져 있다. $\mathrm{E}_n$에서는 $3, \dots, n$이 차례로 이어져 있고 $1$은 $3$과, $2$는 $4$와 이어져 있다.

*동형이 아니다.* 동형사상은 꼭짓점의 개수, 차수([[graph-isomorphism|그래프의 동형]]의 (4)), 표를 보존한다. 목록의 두 그래프가 동형이라 하자. 꼭짓점의 개수는 같고, 변에 붙은 가장 큰 표도 같다(변이 없는 것은 $\mathrm{A}_1$뿐이고, 꼭짓점이 하나인 것도 이것뿐이다).

- 꼭짓점이 $2$개인 것은 $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{I}_2(m)$이고, 하나뿐인 변의 표 $3$, $4$, $m \ge 5$가 모두 다르다.
- 꼭짓점이 $3$개 이상이고 가장 큰 표가 $5$인 것은 $\mathrm{H}_3$과 $\mathrm{H}_4$이고, 꼭짓점의 개수가 다르다.
- 꼭짓점이 $3$개 이상이고 가장 큰 표가 $4$인 것은 $\mathrm{B}_n$과 $\mathrm{F}_4$이다. 표가 $4$인 변의 두 끝 가운데 차수가 $1$인 것이 $\mathrm{B}_n$에는 있고($n$), $\mathrm{F}_4$에는 없다.
- 꼭짓점이 $3$개 이상이고 표가 모두 $3$인 것은 $\mathrm{A}_n$, $\mathrm{D}_n$, $\mathrm{E}_n$이다. $\mathrm{A}_n$에는 차수가 $3$인 꼭짓점이 없고, 나머지 둘에는 하나 있다. 그 꼭짓점의 이웃 가운데 차수가 $1$인 것은 $\mathrm{D}_n$에서 $n - 1$과 $n$을 포함해 둘 이상이고, $\mathrm{E}_n$에서는 이웃 $2$, $3$, $5$ 가운데 $2$ 하나이다.

어느 경우에나 두 그래프는 같은 것이다.
:::

## 예시와 반례

:::example[A₃형의 형식]
$\mathrm{A}_3$에서는 이웃한 두 단순근의 값이 $-\cos(\pi/3) = -\tfrac{1}{2}$입니다. 그래서
$$
\begin{aligned}
&B(x, x) \\
&= x_1^2 + x_2^2 + x_3^2 - x_1x_2 - x_2x_3 \\
&= \tfrac{1}{2}\bigl(x_1^2 + (x_1 - x_2)^2 \\
&\qquad + (x_2 - x_3)^2 + x_3^2\bigr)
\end{aligned}
$$
입니다. 제곱의 합이 $0$이면 $x_1 = 0$, $x_2 = x_1$, $x_3 = x_2$이므로 $x = 0$입니다. $\mathrm{A}_3$은 양의 정부호입니다.
:::

:::counterexample[삼각형]
꼭짓점이 $3$개이고 셋이 서로 표가 $3$인 변으로 이어진 그래프는 양의 정부호가 아닙니다. $x = (1, 1, 1)$에서 $B(x, x) = 3 - 3 = 0$입니다. 평면에서 둘씩 $2\pi/3$를 이루는 세 단위벡터를 떠올리면 됩니다. 세 벡터의 합이 영벡터이므로 일차독립이 아닙니다.
:::

:::counterexample[행렬식만 보면 놓치는 경우]
양의 정부호이면 $\det A_M > 0$이지만 거꾸로는 아닙니다. 세 변의 표가 모두 $\infty$인 삼각형에서는 $\det A_M = -4$로 음수입니다. 이런 삼각형 둘을 나란히 놓은, 꼭짓점이 $6$개인 그래프에서는 행렬식이 $16$으로 양수이지만 양의 정부호가 아닙니다. (3)에 의해 연결 성분을 하나씩 보아야 합니다.
:::

## 확인 질문

:::check[D₃이라는 이름을 목록에 넣지 않은 까닭은 무엇일까요?]
$n = 3$으로 두면 변은 $\{1, 2\}$와 $\{1, 3\}$이고, 이것은 가운데가 $1$인 한 줄이므로 $\mathrm{A}_3$과 동형입니다. 같은 그래프에 두 이름을 주지 않으려고 $n \ge 4$로 정했습니다. $\mathrm{B}_1$을 두지 않은 것도 비슷한 까닭입니다.
:::

:::check[두 거울이 평행하면 변의 표는 무엇일까요?]
표 $\infty$입니다. 그때 두 단순근의 값은 $-1$이고, (4)에 의해 양의 정부호가 아닙니다. 각이 $\pi$인 두 단위벡터는 서로 부호만 다르므로 일차독립일 수 없다는 사실과 맞아떨어집니다.
:::
