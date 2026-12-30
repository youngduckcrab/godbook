---
title: 경계에서 읽는 차수
title_en: "Reading the Degree from the Boundary"
aliases: ["경계에서 읽는 차수", "경계의 사상의 차수", "degree and boundary map", "boundary formula for the degree"]
kind: theorem
field: low-dimensional-topology
msc: ["55M25", "57R35"]
level: undergrad
summary: "D 가 ℝⁿ 안의 경계가 있는 콤팩트 n 차원 다양체이고 n ≥ 2 이면, D 안에서 f(x) = y 의 해를 부호를 붙여 센 수는 경계의 점 x 를 f(x) − y 의 방향으로 보내는 사상의 브라우어 차수와 같다. 가역행렬이 구면에 주는 사상의 차수가 행렬식의 부호라는 것이 해 하나의 몫을 준다."
requires: [degree-over-a-point-of-a-compact-set, smooth-map-on-a-subset, manifold-with-boundary, brouwer-degree, unit-sphere-in-rn, boundary-orientation, determinant, oriented-manifold, smooth-manifold-examples, sphere-is-simply-connected, smooth-homotopy, brouwer-degree-properties, heine-borel-in-rn, total-derivative, orientation-of-a-vector-space]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 14.3 과 그 증명, p. 238–239; Theorem 14.4 의 증명, p. 239–240; §14.7, Corollary 14.9 앞의 문단, p. 244"
    checked: original
    note: "출처는 영점을 가운데로 한 작은 공들을 큰 공에서 뺀 집합에서 정규화한 벡터장이 보르디즘을 준다는 것과, 보르디즘에서 차수가 변하지 않는다는 것으로 구면의 차수를 작은 구면의 차수의 합으로 쓴다. 이 항목의 (2)의 증명도 작은 공을 뺀 다양체를 쓴다. 보르디즘 대신 경계에서 온 사상의 차수가 0 이라는 브라우어 차수의 (6)을 쓰고, 큰 공 대신 경계가 있는 콤팩트 다양체를 둔다. 비퇴화인 경우 출처는 선형 동형인 경우는 바로 나온다고 적고 1.14 절의 결과로 돌린다. 이 항목은 선형인 경우를 (1)로 증명하고, 두 벡터가 반대 방향이 아니라는 것으로 돌린다. p. 244 는 관 근방에서 영점마다 작은 공을 파내 경계의 가우스 사상의 차수가 영점의 부호의 합이라는 것을 얻는다. (2)의 증명과 같은 방법이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.7, Definition 2.7.10 뒤의 문단들, p. 37–38"
    checked: original
    note: "고정점마다 작은 공을 파낸 다양체의 경계 전체에서 차수가 0 이라는 것으로 바깥 구면의 차수를 작은 구면의 차수의 합으로 쓴다. (2)의 증명의 이 걸음과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
차수 $\deg(f, D, y)$와 $0$이 아닌 실수의 부호 $\operatorname{sgn}$은 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 것이고, 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 경계가 있는 다양체와 $\operatorname{bdry} D$는 [[manifold-with-boundary|경계가 있는 다양체]], 브라우어 차수 $\deg$는 [[brouwer-degree|브라우어 차수]]의 것이다. [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^{n-1}$에는 [[boundary-orientation|경계의 방향]]의 (5)의 표준 방향을 주고, $\rho(x) = \lVert x \rVert^{-1}x$는 $x \ne 0_{\mathbb{R}^n}$을 노름으로 나누는 사상 $\mathbb{R}^n - \{0_{\mathbb{R}^n}\} \to \mathbb{S}^{n-1}$이다. $\det$는 [[determinant|행렬식]]의 것이다.

$n \ge 2$는 정수이고, $D \subseteq \mathbb{R}^n$은 경계가 있는 콤팩트 $n$차원 다양체이며, $f : D \to \mathbb{R}^n$은 매끄럽고, $y \in \mathbb{R}^n$은 모든 $x \in \operatorname{bdry} D$에서 $f(x) \ne y$이다. $D$에 [[oriented-manifold|방향이 있는 다양체]]의 (4)의 표준 방향을, $\operatorname{bdry} D$에 그 경계의 방향을 준다. 경계가 있는 다양체의 (10)에 의해 $\partial D = \operatorname{bdry} D$이므로 $\deg(f, D, y)$가 정해진다. 다음이 성립한다.

1. (가역행렬) $A$가 가역인 $n \times n$ 행렬이면, $z$를 $\rho(Az)$로 보내는 사상 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$은 매끄러운 미분동형이고 그 브라우어 차수는 $\operatorname{sgn} \det A$이다.
2. (경계에서 읽기) $x$를 $\rho(f(x) - y)$로 보내는 매끄러운 사상을 $g : \operatorname{bdry} D \to \mathbb{S}^{n-1}$이라 하면
   $$
   \deg(f, D, y) = \deg g
   $$
   이다.
3. (닫힌 공) $c \in \mathbb{R}^n$이고 $R > 0$이며 $D$가 닫힌 공 $C(c, R)$이면, $\deg(f, D, y)$는 $z$를 $\rho(f(c + Rz) - y)$로 보내는 사상 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$의 브라우어 차수이다.
:::

:::english
Let $n \ge 2$, let $D \subseteq \mathbb{R}^n$ be a compact $n$-manifold with boundary carrying the standard orientation, $f : D \to \mathbb{R}^n$ smooth and $y \notin f(\operatorname{bdry} D)$. Write $\rho(x) = \lVert x \rVert^{-1}x$.

1. For an invertible matrix $A$ the map $z \mapsto \rho(Az)$ of $\mathbb{S}^{n-1}$ is a diffeomorphism of Brouwer degree $\operatorname{sgn} \det A$.
2. $\deg(f, D, y)$ equals the Brouwer degree of the map $\operatorname{bdry} D \to \mathbb{S}^{n-1}$ sending $x$ to $\rho(f(x) - y)$.
3. For a closed ball $C(c, R)$ this is the degree of the self-map of $\mathbb{S}^{n-1}$ sending $z$ to $\rho(f(c + Rz) - y)$.
:::

## 직관

앞 항목에서 차수는 경계에서의 값만으로 정해진다는 것을 보았습니다. 그렇다면 경계의 값에서 차수를 바로 읽는 방법이 있어야 합니다. 이 항목이 그 방법입니다. 경계의 점 $x$마다 서서 $f(x)$가 $y$에서 볼 때 어느 쪽에 있는지, 그 방향만 적습니다. 방향은 단위구면의 점이므로 경계에서 구면으로 가는 사상이 생기고, 그 브라우어 차수가 안쪽의 해의 수입니다.

호수 둘레를 한 바퀴 돌며 물이 어느 쪽으로 흐르는지만 적은 기록을 떠올려 보세요. 호수 안을 들여다보지 않아도, 화살표가 한 바퀴 도는 동안 몇 번 돌았는지로 안쪽의 소용돌이를 부호를 붙여 센 수를 알 수 있습니다. 화살표가 돌지 않았다면 소용돌이가 없거나, 있더라도 부호가 서로 지워집니다.

증명은 해 둘레에 작은 공을 파내는 것입니다. 파내고 남은 곳에서는 $f(x) - y$가 영벡터가 아니므로 방향을 적는 사상이 남은 곳 전체에서 정해집니다. 경계에서 온 사상의 차수는 $0$이므로 바깥 경계의 몫과 구멍 경계의 몫이 서로 지워지고, 구멍 하나의 몫은 해 하나의 부호입니다.

## 증명

:::idea
$y$를 정칙값으로 옮긴 뒤 해마다 작은 공을 빼서 $W$를 만들고, $W$에서 $\mathbb{S}^{n-1}$로 가는 사상 $\rho(f - y)$에 [[brouwer-degree|브라우어 차수]]의 (6)을 쓴다. 작은 구면에서는 $f - y$를 그 일차 근사로 바꾸어도 차수가 같고, 일차 근사의 차수가 (1)이다.
:::

:::hint
$g(z) = \rho(Az)$이면 $Dg$는 $w$를 $\lVert Az \rVert^{-1}Aw$에서 $g(z)$의 배수를 뺀 것으로 보낸다. 행렬식의 첫 열이 $g(z)$일 때 이 배수는 어떻게 되는가?
:::

:::hint
$W$의 경계로 본 작은 구면의 방향은 작은 공의 경계로 본 방향과 같은가?
:::

:::proof
$n \ge 2$이므로 $\mathbb{S}^{n-1}$은 콤팩트 연결 $n - 1$차원 다양체이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1), [[sphere-is-simply-connected|구면의 단일연결]]의 (1)), $\rho$는 매끄럽다([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)). $D = \emptyset$이면 (2)의 양쪽은 $0$이다.

**(1).** $g(z) = \rho(Az)$로 쓴다. $A$는 가역이므로 $g$는 $\mathbb{S}^{n-1}$의 모든 점에서 정해지고 매끄럽다. $A^{-1}g(z) = \lVert Az \rVert^{-1}z$이므로 $\rho(A^{-1}g(z)) = z$이고, $A$와 $A^{-1}$을 바꾸어도 같다. 따라서 $g$는 매끄러운 미분동형이고 그 역은 $z$를 $\rho(A^{-1}z)$로 보내는 사상이다.

$x \ne 0_{\mathbb{R}^n}$에서 $D\rho(x)h = \lVert x \rVert^{-1}h - \lVert x \rVert^{-3}\langle x, h \rangle x$이므로, $w \in T_z\mathbb{S}^{n-1}$이면 어떤 실수 $\lambda$에 대하여
$$
d_zg(w) = \lVert Az \rVert^{-1}Aw + \lambda g(z)
$$
이다. $(w_1, \dots, w_{n-1})$을 $T_z\mathbb{S}^{n-1}$의 양의 기저라 하자. 첫 열의 배수를 다른 열에 더해도 행렬식은 같고 $g(z) = \lVert Az \rVert^{-1}Az$이므로
$$
\begin{aligned}
&\det[g(z) \; d_zg(w_1) \; \cdots \; d_zg(w_{n-1})] \\
&= \lVert Az \rVert^{-n} \det[Az \; Aw_1 \; \cdots \; Aw_{n-1}] \\
&= \lVert Az \rVert^{-n} \det A \\
&\quad \cdot \det[z \; w_1 \; \cdots \; w_{n-1}]
\end{aligned}
$$
이다. 마지막 행렬식은 양수이므로 전체의 부호는 $\operatorname{sgn} \det A$이다. 표준 방향의 판정([[boundary-orientation|경계의 방향]]의 (5))에 의해, $\det A > 0$이면 $g$는 모든 점에서 방향을 지키고 $\det A < 0$이면 모든 점에서 뒤집는다. [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (2)의 (i)에 의해 $\deg g = \operatorname{sgn} \det A$이다.

**(2).** *정칙값으로 옮기기.* $y'$을 $(f, D, y)$의 가까운 정칙값이라 하자. $\deg(f, D, y') = \deg(f, D, y)$이다(콤팩트 집합 위의 사상의 차수의 (2)의 (iii)). $0 \le t \le 1$이고 $q_t = (1 - t)y + ty'$이면 모든 $x \in \operatorname{bdry} D$에서 $\lVert q_t - y \rVert < \lVert f(x) - y \rVert$이므로 $f(x) \ne q_t$이다. 따라서 $te_1 \frown x$를 $\rho(f(x) - q_t)$로 보내는 사상은 $\operatorname{bdry} D$에서 $\mathbb{S}^{n-1}$로 가는 매끄러운 호모토피이고, 브라우어 차수의 (5)에 의해 $\rho(f - y)$와 $\rho(f - y')$의 차수는 같다. 그러므로 $y$가 $f|_{\operatorname{Int} D}$의 정칙값이라 해도 된다. 이때 $f(x) = y$인 $x \in D$는 유한 개이고 모두 $\operatorname{Int} D$에 든다. 이것을 $x_1, \dots, x_k$라 하자. $k = 0$이어도 된다. $A_i = Df(x_i)$로 쓰면 $A_i$는 가역이다.

*작은 공.* $r_0 > 0$을 충분히 작게 잡아, $C(x_i, r_0)$들이 $\operatorname{Int} D$에 포함되고 서로 만나지 않으며 $0 < \lVert x - x_i \rVert \le r_0$이면
$$
\begin{aligned}
&\lVert f(x) - y - A_i(x - x_i) \rVert \\
&\quad < \lVert A_i(x - x_i) \rVert
\end{aligned}
$$
이게 한다. $\lVert A_ih \rVert$는 $\lVert h \rVert = 1$에서 양수인 최솟값 $c_i$를 가져([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)) $\lVert A_ih \rVert \ge c_i\lVert h \rVert$이고, $f(x_i) = y$이므로 [[total-derivative|전미분]]의 정의에 의해 왼쪽은 $x$가 $x_i$에 가까우면 $c_i\lVert x - x_i \rVert$보다 작기 때문이다. $r = \tfrac{1}{2}r_0$으로 두고 $S_i = \{x \in \mathbb{R}^n : \lVert x - x_i \rVert = r\}$로 쓴다.

*구멍을 낸 다양체.* $W$를 $D$에서 $B(x_1, r), \dots, B(x_k, r)$를 뺀 집합이라 하자. $W$는 콤팩트이다. $W$는 다음 두 종류의 집합으로 덮이고, 이들은 $W$에서 열린집합이다.

- $D$에서 $C(x_1, r), \dots, C(x_k, r)$를 뺀 집합. 이것은 $D$에서 열린집합이므로 경계가 있는 $n$차원 다양체이고 그 경계는 $\operatorname{bdry} D$이다([[manifold-with-boundary|경계가 있는 다양체]]의 (2)의 (ii)).
- $i$마다 $\{x \in B(x_i, r_0) : \lVert x - x_i \rVert^2 - r^2 \ge 0\}$. $0$은 열린 공 $B(x_i, r_0)$ 위의 함수 $\lVert x - x_i \rVert^2 - r^2$의 정칙값이므로 경계가 있는 다양체의 (8)에 의해 이것은 경계가 있는 $n$차원 다양체이고, 그 경계는 $S_i$이며, $x \in S_i$에서 $v$가 바깥쪽인 것은 정확히 $\langle x - x_i, v \rangle < 0$일 때이다.

따라서 $W$는 경계가 있는 콤팩트 $n$차원 다양체이고, $\operatorname{bdry} W$는 서로 만나지 않는 $\operatorname{bdry} D, S_1, \dots, S_k$의 합집합이다. 이 집합들은 유한 개의 닫힌집합이므로 각각 $\operatorname{bdry} W$에서 열린집합이다. $W$에 표준 방향을 준다. $\operatorname{bdry} D$ 근방에서 $W$와 $D$는 같으므로 $\operatorname{bdry} D$의 방향은 $D$에서 온 것과 같다. $S_i$에서 $W$의 바깥쪽 벡터 $x_i - x$는 닫힌 공 $C(x_i, r)$의 안쪽 벡터이므로, $S_i$의 방향은 $C(x_i, r)$에서 온 방향의 반대이다([[orientation-of-a-vector-space|벡터공간의 방향]]의 (2)의 (ii)).

*지우기.* $W$에서 $f(x) \ne y$이므로 $G(x) = \rho(f(x) - y)$는 매끄러운 사상 $W \to \mathbb{S}^{n-1}$이다. 브라우어 차수의 (6)에 의해 $\deg(G|_{\operatorname{bdry} W}) = 0$이다. $S_i$에 $C(x_i, r)$에서 온 방향을 주고 센 $G|_{S_i}$의 차수를 $\kappa_i$라 하면, 브라우어 차수의 성질과 연속함수의 (3)과 (5)에 의해
$$
0 = \deg g - \kappa_1 - \cdots - \kappa_k
$$
이다. $g = G|_{\operatorname{bdry} D}$이다.

*해 하나의 몫.* $z$를 $x_i + rz$로 보내는 사상은 $C(0_{\mathbb{R}^n}, 1)$에서 $C(x_i, r)$로 가는 매끄러운 미분동형이고, 전미분이 $r$을 곱하는 것이므로 방향을 지킨다. 따라서 그것을 경계로 제한한 $\mathbb{S}^{n-1} \to S_i$도 방향을 지키고(경계의 방향의 (1)), 브라우어 차수의 성질과 연속함수의 (2)의 (ii)에 의해 $\kappa_i$는 $z$를 $\rho(f(x_i + rz) - y)$로 보내는 사상 $g_i : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$의 차수이다. 이것을 $z$를 $\rho(A_iz)$로 보내는 사상과 견준다. $a = f(x_i + rz) - y$, $b = rA_iz$로 두면 $\lVert a - b \rVert < \lVert b \rVert$이고 $\rho(b) = \rho(A_iz)$이다. $\rho(a) = -\rho(b)$라면 $a = -\lVert a \rVert \lVert b \rVert^{-1}b$이므로 $\lVert a - b \rVert = \lVert a \rVert + \lVert b \rVert \ge \lVert b \rVert$가 되어 모순이다. 그러므로 매끄러운 호모토피의 (4)의 (ii)에 의해 두 사상은 매끄럽게 호모토픽이고, (1)에 의해 $\kappa_i = \operatorname{sgn} \det A_i$이다.

합하면 $\deg g = \operatorname{sgn} \det A_1 + \cdots + \operatorname{sgn} \det A_k$이다. $y$가 정칙값이므로 이것은 $\deg(f, D, y)$이다(콤팩트 집합 위의 사상의 차수의 (2)의 (i)).

**(3).** $z$를 $c + Rz$로 보내는 사상은 $C(0_{\mathbb{R}^n}, 1)$에서 $C(c, R)$로 가는 방향을 지키는 매끄러운 미분동형이다. 위와 같이 그 경계로의 제한은 방향을 지키므로, (2)의 $g$의 차수는 $g$를 이 제한과 합성한 사상의 차수와 같다.
:::

## 예시와 반례

:::example[제곱하는 사상의 경계]
평면의 닫힌 단위원판에서 $f(z) = z^2$이라 합시다. 경계의 원에서 $f$는 $z$를 $z^2$으로 보내고 이 사상의 브라우어 차수는 $2$입니다. (3)에 의해 $\deg(f, D, 0) = 2$입니다. 앞 항목에서 $\tfrac{1}{4}$ 위의 해 두 개를 세어 얻은 값과 같습니다. 이번에는 원판 안쪽을 보지 않았습니다.
:::

:::example[고리 모양의 영역]
$D = \{x \in \mathbb{R}^2 : 1 \le \lVert x \rVert \le 2\}$이고 $f(x) = x$, $y = 0$이라 합시다. $0 \notin D$이므로 해가 없고 차수는 $0$입니다. 경계는 원 두 개입니다. 바깥 원의 몫은 $1$입니다. 안쪽 원에서는 $D$의 바깥쪽이 원의 중심 쪽이므로 방향이 뒤집혀 몫이 $-1$이고, 더하면 $0$입니다. 증명에서 작은 공을 파낸 모양이 바로 이것입니다.
:::

:::counterexample[$n = 1$이면 이 꼴로 쓸 수 없다]
$n = 1$이면 과녁 $\mathbb{S}^0$은 두 점이고 연결이 아니므로, 연결인 과녁에 대해 정한 브라우어 차수를 쓸 수 없습니다. 구간에서는 앞 항목의 (8)이 같은 일을 합니다. 두 끝에서 $u - c$의 부호를 읽어 그 차의 반을 취하는 식이 "경계에서 방향을 읽는 것"의 $1$차원 꼴입니다.
:::

## 확인 질문

:::check[$D$가 닫힌 단위 공이고 $f(x) = x$이며 $y = 3e_1$이면 경계의 사상은 어떤 사상이고 차수는 얼마인가?]
$x$를 $\rho(x - 3e_1)$로 보내는 사상입니다. $x - 3e_1$의 첫째 좌표는 늘 음수이므로 이 사상은 $e_1$을 값으로 갖지 않습니다. 전사가 아니므로 차수는 $0$이고, $D$에 $x = 3e_1$인 점이 없다는 것과 맞습니다.
:::

:::check[증명에서 작은 공을 파내지 않고 $D$ 전체에서 $G$를 정할 수 있으면 무엇이 나오는가?]
그럴 수 있는 것은 해가 없을 때, 곧 $k = 0$일 때입니다. 그러면 $W = D$이고 경계에서 온 사상의 차수가 $0$이므로 $\deg g = 0$입니다. 거꾸로 $\deg g \ne 0$이면 $D$ 안에 해가 있습니다.
:::
