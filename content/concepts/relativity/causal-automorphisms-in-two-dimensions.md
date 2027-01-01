---
title: 공간이 1차원일 때의 인과 동형
title_en: Causal Automorphisms in Two-Dimensional Spacetime
aliases: [1+1 차원의 인과 동형, 빛원뿔 좌표, 빛꼴 좌표, light-cone coordinates, null coordinates, causal automorphisms of two-dimensional Minkowski space]
kind: theorem
field: relativity
msc: ["83A05", "51B20"]
level: undergrad
summary: 공간의 차원이 1이면 시간과 위치의 합과 차를 좌표로 써서 인과 순서를 두 좌표의 크기 비교로 적을 수 있다. 순서를 지키는 전단사는 두 좌표를 저마다 순증가하는 전단사로 바꾸거나 자리까지 맞바꾼 것이고, 빛으로 이어짐만 지키는 전단사는 연속이 아닐 수도 있다.
requires: [minkowski-form, causal-vectors, causal-order, order-intervals-in-minkowski-space, lightlike-lines-and-hyperplanes, lorentz-boost, injective-surjective-bijective, derivative-and-monotonicity, inverse-of-strictly-monotone-function, nth-root, continuity-in-metric-spaces]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.4절, Theorem 3 의 증명 자리에 적은 반례, p.11; 2.5절, p.14"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 두 빛꼴 좌표에 같은 함수 h 를 쓰는 사상을 들어 차원의 조건이 필요하다고 적는다. h 는 매끄럽고 도함수가 양수인 함수라고만 적는다. 그런 h 는 전사가 아닐 수도 있으므로(예컨대 지수함수) 이 항목은 h 가 전단사라고 적는다. 이 항목의 (3)은 두 좌표에 다른 함수를 쓰고 자리를 바꾸는 것까지 넣어 모두 찾은 것이며, (1)–(4)의 진술과 증명은 이 사이트가 쓴 것이다. p.14 에는 시공간의 차원이 2 이면 알렉산드로프–제이만의 결과가 성립하지 않는다는 말이 있다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.2절, Theorem 4 의 증명 자리에 적은 반례, p.30"
    checked: original
    note: "같은 저자의 다른 글에 실린 같은 반례이다. 두 빛꼴 좌표에 도함수가 양수인 매끄러운 함수 하나를 함께 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n = 1$이고, $\mathbb{R}^{1+1} = \mathbb{R}^2$의 원소 $x = (x_0, x_1)$과 $q(x) = -x_0^2 + x_1^2$은 [[minkowski-form|민코프스키 공간]]의 것이다. 인과 순서 $\preceq$, 시간 순서 $\ll$, 관계 $\sim_0$과 "두 방향으로 지킨다"는 [[causal-order|인과 순서와 시간 순서]]의 것이다. 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 뜻이다.

**빛꼴 좌표.** $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
s(x) &= x_0 + x_1, \\
t(x) &= x_0 - x_1
\end{aligned}
$$
로 두고 이것을 $x$의 **빛꼴 좌표**(light-cone coordinates)라 한다. 실수 $b$, $c$마다 $s(x) = b$이고 $t(x) = c$인 $x$가 꼭 하나 있고, 그것은 $\left(\frac{b + c}{2}, \frac{b - c}{2}\right)$이다.

1. (빛꼴 좌표로 적은 관계) $q(x) = -s(x)\,t(x)$이다. $x, y \in \mathbb{R}^2$이면 다음이 성립한다.
   - (i) $x \preceq y$인 것은 정확히 $s(x) \le s(y)$이고 $t(x) \le t(y)$일 때이다.
   - (ii) $x \ll y$인 것은 정확히 $s(x) < s(y)$이고 $t(x) < t(y)$일 때이다.
   - (iii) $x \sim_0 y$인 것은 정확히 $s(x) = s(y)$이거나 $t(x) = t(y)$일 때이다.
2. (빛으로 이어짐을 지키는 전단사) $f : \mathbb{R}^2 \to \mathbb{R}^2$이 [[injective-surjective-bijective|전단사]]라 하자. $f$가 $\sim_0$을 두 방향으로 지키는 것은 정확히 전단사 $h_1, h_2 : \mathbb{R} \to \mathbb{R}$이 있어서 다음 가운데 하나가 성립할 때이다.
   - (가) 모든 $x$에서 $s(f(x)) = h_1(s(x))$이고 $t(f(x)) = h_2(t(x))$이다.
   - (나) 모든 $x$에서 $s(f(x)) = h_1(t(x))$이고 $t(f(x)) = h_2(s(x))$이다.
3. (순서를 지키는 전단사) 전단사 $f$가 $\preceq$를 두 방향으로 지키는 것은 정확히 $f$가 (2)의 꼴이고 $h_1$, $h_2$가 둘 다 순증가일 때이다. $\ll$을 두 방향으로 지키는 것도 정확히 이때이다.
4. (아핀도 연속도 아닐 수 있다)
   - (i) $\preceq$를 두 방향으로 지키지만, $f(x) = Ax + a$인 행렬 $A$와 벡터 $a$가 없는 전단사 $f$가 있다.
   - (ii) $\sim_0$을 두 방향으로 지키지만 연속이 아닌 전단사 $f$가 있다.
:::

:::english
Let $n = 1$. Elements $x = (x_0, x_1)$ of $\mathbb{R}^{1+1} = \mathbb{R}^2$ and $q(x) = -x_0^2 + x_1^2$ are those of Minkowski space. The causal order $\preceq$, the chronological order $\ll$, the relation $\sim_0$ and "preserves in both directions" are those of the entry on causal and chronological order. Strictly increasing has the meaning given in the entry on derivatives and monotonicity.

**Light-cone coordinates.** For $x \in \mathbb{R}^2$ put
$$
\begin{aligned}
s(x) &= x_0 + x_1, \\
t(x) &= x_0 - x_1,
\end{aligned}
$$
called the **light-cone coordinates** of $x$. For all real numbers $b$ and $c$ there is exactly one $x$ with $s(x) = b$ and $t(x) = c$, namely $\left(\frac{b + c}{2}, \frac{b - c}{2}\right)$.

1. (The relations in light-cone coordinates) $q(x) = -s(x)\,t(x)$. For $x, y \in \mathbb{R}^2$ the following hold.
   - (i) $x \preceq y$ if and only if $s(x) \le s(y)$ and $t(x) \le t(y)$.
   - (ii) $x \ll y$ if and only if $s(x) < s(y)$ and $t(x) < t(y)$.
   - (iii) $x \sim_0 y$ if and only if $s(x) = s(y)$ or $t(x) = t(y)$.
2. (Bijections preserving the lightlike relation) Let $f : \mathbb{R}^2 \to \mathbb{R}^2$ be a bijection. Then $f$ preserves $\sim_0$ in both directions if and only if there are bijections $h_1, h_2 : \mathbb{R} \to \mathbb{R}$ such that one of the following holds.
   - (a) $s(f(x)) = h_1(s(x))$ and $t(f(x)) = h_2(t(x))$ for all $x$.
   - (b) $s(f(x)) = h_1(t(x))$ and $t(f(x)) = h_2(s(x))$ for all $x$.
3. (Bijections preserving the orders) A bijection $f$ preserves $\preceq$ in both directions if and only if $f$ is of the form in (2) with $h_1$ and $h_2$ both strictly increasing. It preserves $\ll$ in both directions if and only if the same holds.
4. (Possibly neither affine nor continuous)
   - (i) There is a bijection $f$ that preserves $\preceq$ in both directions but for which there are no matrix $A$ and vector $a$ with $f(x) = Ax + a$.
   - (ii) There is a bijection $f$ that preserves $\sim_0$ in both directions but is not continuous.
:::

## 직관

공간이 한 줄뿐이면 빛은 오른쪽으로 가거나 왼쪽으로 가거나 둘 중 하나입니다. 오른쪽으로 가는 빛을 따라가면 $t = x_0 - x_1$이 변하지 않고, 왼쪽으로 가는 빛을 따라가면 $s = x_0 + x_1$이 변하지 않습니다. 그래서 평면은 두 종류의 빛꼴 직선으로 된 그물이고, 점은 그물의 가로줄 번호와 세로줄 번호로 적힙니다.

"빛으로 이어진다"는 같은 줄에 있다는 말입니다. 이것만 지키면 되므로 줄의 번호를 아무렇게나 다시 매겨도 됩니다. 가로줄의 번호와 세로줄의 번호는 서로 아무 상관이 없습니다. 순서까지 지키려면 번호의 크기 순서를 지키면 되고, 간격은 마음대로 늘이거나 줄여도 됩니다.

공간이 2차원 이상이면 빛이 갈 수 있는 방향이 끝없이 많고, 한 방향의 줄의 번호를 다시 매기면 다른 방향의 줄이 구부러집니다. [[alexandrov-zeeman-theorem|알렉산드로프–제이만 정리]]가 $n \ge 2$에서만 성립하는 까닭이 여기에 있습니다.

## 증명

:::idea
빛꼴 좌표로 적으면 (1)은 부등식 $|v_1| \le v_0$을 둘로 나눈 것이다. 빛꼴 직선은 $s$가 일정한 것과 $t$가 일정한 것의 두 종류뿐이고, 서로 다른 두 직선이 만나는 것은 정확히 종류가 다를 때이다. $\sim_0$을 지키는 전단사는 직선을 직선으로 보내고 만나는지를 지키므로 종류를 통째로 지키거나 통째로 바꾼다. 그러면 직선의 번호를 바꾸는 함수 $h_1$, $h_2$가 정해진다.
:::

:::hint
$f$가 빛꼴 직선을 빛꼴 직선으로 보낸다는 것을 안 다음, 같은 종류의 두 직선의 상이 다른 종류일 수 있는지 생각해 보세요.
:::

:::proof
**빛꼴 좌표.** $x_0 + x_1 = b$, $x_0 - x_1 = c$를 더하고 빼면 $x_0 = \frac{b + c}{2}$, $x_1 = \frac{b - c}{2}$이고, 이 $x$는 두 식을 만족한다. 또 $s(y - x) = s(y) - s(x)$이고 $t(y - x) = t(y) - t(x)$이다.

**(1)의 증명.** $-(x_0 + x_1)(x_0 - x_1) = -x_0^2 + x_1^2 = q(x)$이다. $v = y - x$로 두자. 인과 순서와 시간 순서의 (1)에 의해 $x \preceq y$인 것은 정확히 $|v_1| \le v_0$일 때, 곧 $-v_1 \le v_0$이고 $v_1 \le v_0$일 때이고, 이것은 $s(v) \ge 0$이고 $t(v) \ge 0$이라는 것이다. $x \ll y$에서는 부등호를 모두 $<$로 바꾸면 된다. $x \sim_0 y$인 것은 정확히 $q(v) = -s(v)\,t(v) = 0$일 때, 곧 $s(v) = 0$이거나 $t(v) = 0$일 때이다.

**두 종류의 빛꼴 직선.** 실수 $c$마다
$$
\begin{aligned}
S_c &= \{x \in \mathbb{R}^2 : s(x) = c\}, \\
T_c &= \{x \in \mathbb{R}^2 : t(x) = c\}
\end{aligned}
$$
로 두자. [[causal-vectors|빛꼴]] 벡터 $k$는 $q(k) = 0$, $k \ne 0$이므로 $s(k) = 0$이고 $t(k) \ne 0$이거나, $t(k) = 0$이고 $s(k) \ne 0$이다. 앞의 경우 $x + \mathbb{R}k = S_{s(x)}$이고 뒤의 경우 $x + \mathbb{R}k = T_{t(x)}$이다. $s(k) = 0$일 때 $z \in S_{s(x)}$이면 $s(z - x) = 0$이고 $z - x$는 $t$의 값이 같은 $k$의 실수배이기 때문이며, 뒤의 경우도 같다. 따라서 빛꼴 직선 전체는 $S_c$ 전체와 $T_c$ 전체이다. $c \ne c'$이면 $S_c \cap S_{c'} = \emptyset$이고 $T_c \cap T_{c'} = \emptyset$이며, $S_b \cap T_c$는 언제나 한 점이다. 곧 서로 다른 두 빛꼴 직선이 만나는 것은 정확히 종류가 다를 때이다.

**(2)의 증명.** (가)이면 $h_1$, $h_2$가 단사이므로 $s(f(x)) = s(f(y))$인 것은 정확히 $s(x) = s(y)$일 때이고 $t$에서도 그렇다. (1)의 (iii)에 의해 $f$는 $\sim_0$을 두 방향으로 지킨다. (나)이면 $s(f(x)) = s(f(y))$인 것은 정확히 $t(x) = t(y)$일 때이고 $t(f(x)) = t(f(y))$인 것은 정확히 $s(x) = s(y)$일 때이므로 결론이 같다.

거꾸로 $f$가 $\sim_0$을 두 방향으로 지킨다고 하자. $\ell$이 빛꼴 직선이고 $x$, $y$가 그 서로 다른 두 점이면 [[lightlike-lines-and-hyperplanes|빛꼴 직선과 빛꼴 초평면]]의 (1)에 의해 $x \sim_0 y$이고 $\ell = \{z : z \sim_0 x \text{이고 } z \sim_0 y\}$이다. $f$는 전단사이므로 $f(\ell)$은 $w \sim_0 f(x)$이고 $w \sim_0 f(y)$인 $w$ 전체이고, $f(x) \ne f(y)$, $f(x) \sim_0 f(y)$이므로 같은 번호에 의해 빛꼴 직선이다. $f$의 역함수도 $\sim_0$을 두 방향으로 지키므로 빛꼴 직선을 빛꼴 직선으로 보낸다.

$f$는 단사이므로 서로 다른 두 빛꼴 직선의 상은 서로 다르고, 두 직선이 만나는 것은 정확히 상이 만날 때이다. 따라서 두 직선의 종류가 같은 것은 정확히 두 상의 종류가 같을 때이다. $S_0$의 상의 종류에 따라 나눈다.

*$f(S_0)$이 $S$ 종류인 경우.* 모든 $S_c$의 상은 $S$ 종류이고 모든 $T_c$의 상은 $T$ 종류이다. 그러므로 실수 $c$마다 $f(S_c) = S_{h_1(c)}$, $f(T_c) = T_{h_2(c)}$인 실수 $h_1(c)$, $h_2(c)$가 꼭 하나씩 있다. 서로 다른 직선의 상은 서로 다르므로 $h_1$과 $h_2$는 단사이다. $b$가 실수이면 $f$의 역함수에 의한 $S_b$의 상 $m$은 빛꼴 직선이고 $f(m) = S_b$가 $S$ 종류이므로 $m$도 $S$ 종류이다. 곧 $m = S_c$이고 $h_1(c) = b$인 $c$가 있다. $h_2$도 마찬가지로 전사이다. $x \in S_{s(x)}$이므로 $f(x) \in S_{h_1(s(x))}$, 곧 $s(f(x)) = h_1(s(x))$이고, 같은 까닭으로 $t(f(x)) = h_2(t(x))$이다. 이것이 (가)이다.

*$f(S_0)$이 $T$ 종류인 경우.* 모든 $S_c$의 상은 $T$ 종류이고 모든 $T_c$의 상은 $S$ 종류이다. $f(T_c) = S_{h_1(c)}$, $f(S_c) = T_{h_2(c)}$로 $h_1$, $h_2$를 정하면 앞에서와 같이 둘은 전단사이고 (나)가 성립한다.

**(3)의 증명.** [[order-intervals-in-minkowski-space|겹원뿔과 보통 위상]]의 (6)에 의해 $\preceq$를 두 방향으로 지키는 것과 $\ll$을 두 방향으로 지키는 것은 같은 말이므로 $\preceq$만 보면 된다.

$f$가 (2)의 꼴이고 $h_1$, $h_2$가 순증가라 하자. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (1)에 의해 실수 $b$, $c$에서 $b \le c$인 것은 정확히 $h_i(b) \le h_i(c)$일 때이다. (1)의 (i)에 의해 $f$는 $\preceq$를 두 방향으로 지킨다.

거꾸로 $f$가 $\preceq$를 두 방향으로 지킨다고 하자. 겹원뿔과 보통 위상의 (6)에 의해 $f$는 $\sim_0$도 두 방향으로 지키므로 (2)의 꼴이다. $b < c$라 하자. (가)이면 $s(x) = b$, $s(y) = c$, $t(x) = t(y) = 0$인 $x$, $y$를 잡는다. (1)의 (i)에 의해 $x \preceq y$이므로 $f(x) \preceq f(y)$이고 $h_1(b) \le h_1(c)$이다. $h_1$은 단사이므로 $h_1(b) < h_1(c)$이다. $s$와 $t$의 자리를 바꾸면 $h_2(b) < h_2(c)$를 얻는다. (나)이면 $h_1$에는 $t$의 값이 $b$, $c$이고 $s$의 값이 $0$인 두 점을, $h_2$에는 $s$의 값이 $b$, $c$이고 $t$의 값이 $0$인 두 점을 쓰면 된다.

**(4)의 증명.** $h_1$, $h_2$가 전단사 $\mathbb{R} \to \mathbb{R}$이면, $s(f(x)) = h_1(s(x))$이고 $t(f(x)) = h_2(t(x))$인 $f(x)$가 $x$마다 꼭 하나 있어 함수 $f$가 정해진다. $h_1$, $h_2$가 전단사이고 점이 빛꼴 좌표로 꼭 하나 정해지므로 $f$는 전단사이다.

(i) $h_1(b) = b^3$, $h_2(c) = c$로 두자. $b < c$이면 $b^3 < c^3$이다. 또 [[nth-root|n제곱근]]의 (1)에 의해 $c \ge 0$이면 $c$는, $c < 0$이면 $-c$는 어떤 실수의 세제곱이고 $(-b)^3 = -b^3$이므로, 모든 실수는 세제곱이다. 따라서 $h_1$은 순증가인 전단사이다. (3)에 의해 $f$는 $\preceq$를 두 방향으로 지킨다. $f(x) = Ax + a$라면 $f(0) = 0$이므로 $a = 0$이고 $f(2x) = 2f(x)$여야 한다. 그러나 $x = (1, 1)$은 $s(x) = 2$이므로 $s(f(x)) = 8$이고 $s(f(2x)) = 64$여서 어긋난다.

(ii) $h_1(0) = 1$, $h_1(1) = 0$이고 나머지 $b$에서 $h_1(b) = b$이며 $h_2(c) = c$라 하자. $h_1$은 전단사이므로 (2)에 의해 $f$는 $\sim_0$을 두 방향으로 지킨다. 자연수 $m \ge 2$마다 $x_m$을 $s(x_m) = \frac{1}{m}$, $t(x_m) = 0$인 점이라 하면 $x_m = \left(\frac{1}{2m}, \frac{1}{2m}\right)$이고 $f(x_m) = x_m$이다. $\lVert x_m \rVert < \frac{1}{m}$이므로 $0$에 얼마든지 가까운 $x_m$이 있다. 그러나 $f(0)$은 $s$의 값이 $1$, $t$의 값이 $0$인 점 $\left(\frac{1}{2}, \frac{1}{2}\right)$이고 $f(0)$과 $f(x_m)$의 첫 좌표의 차는 $\frac{1}{2} - \frac{1}{2m} \ge \frac{1}{4}$이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $f$는 $0$에서 연속이 아니다.
:::

## 예시와 반례

:::example[로런츠 변환은 어디에 있을까]
신속도가 $\chi$인 [[lorentz-boost|부스트]]
$$
\begin{pmatrix} \cosh \chi & \sinh \chi \\ \sinh \chi & \cosh \chi \end{pmatrix}
$$
는 $s$를 $\exp(\chi)s$로, $t$를 $\exp(-\chi)t$로 보냅니다. (가)에서 $h_1(b) = \exp(\chi)b$, $h_2(c) = \exp(-\chi)c$인 경우입니다. 공간을 뒤집는 $(x_0, -x_1)$은 $s$와 $t$를 맞바꾸므로 (나)에서 $h_1$, $h_2$가 항등함수인 경우이고, $2x$는 (가)에서 $h_1$, $h_2$가 둘 다 두 배인 경우입니다.
:::

:::example[세제곱이 점을 옮기는 모습]
증명의 (4)의 (i)의 $f$에서 $x = (1, 0)$은 $s = t = 1$이므로 제자리에 남습니다. $x = (2, 0)$은 $s = t = 2$이고 상은 $s = 8$, $t = 2$, 곧 $(5, 3)$입니다. 한자리에 머무는 점 $(0, 0)$, $(1, 0)$, $(2, 0)$이 $(0, 0)$, $(1, 0)$, $(5, 3)$으로 가므로 시간꼴 직선은 직선으로 가지 않습니다. 그래도 $(1, 0) \ll (2, 0)$은 $(1, 0) \ll (5, 3)$으로 지켜집니다. $3 < 4$이기 때문입니다.
:::

:::counterexample[순감소하는 함수를 하나만 쓰면]
$h_1(b) = -b$이고 $h_2(c) = c$이면 $f(x)$는 $s = -x_0 - x_1$, $t = x_0 - x_1$인 점 $(-x_1, -x_0)$입니다. $\sim_0$은 두 방향으로 지키지만 $q(f(x)) = -q(x)$이므로 시간꼴과 공간꼴을 맞바꿉니다. $0 \ll e_0$인데 $f(0) = 0$과 $f(e_0) = (0, -1)$은 비교할 수도 없습니다. 둘 다 순감소이면 시간꼴은 시간꼴로 가고 순서가 뒤집힙니다.
:::

:::counterexample[도함수가 양수여도 전단사가 아닐 수 있다]
$h(b) = \exp(b)$는 순증가이지만 값이 양수뿐이므로 $\mathbb{R}$에서 $\mathbb{R}$로의 전단사가 아닙니다. 두 좌표에 모두 이 $h$를 쓰면 $x \preceq y$인 것이 정확히 $f(x) \preceq f(y)$일 때라는 것은 성립하지만, $f$의 상은 $s > 0$이고 $t > 0$인 점, 곧 미래 시간꼴 벡터 전체입니다. 순서를 지킨다고 전사가 저절로 나오지 않으므로 전단사를 따로 가정합니다.
:::

## 확인 질문

:::check[(3)의 $f$는 늘 연속일까?]
그렇습니다. 겹원뿔과 보통 위상의 (6)에 의해 $\preceq$를 두 방향으로 지키는 전단사는 위상동형사상입니다. 공간의 차원이 $1$이어도 그 정리는 성립합니다. 순증가하는 전단사 $\mathbb{R} \to \mathbb{R}$이 저절로 연속이라는 것과도 맞습니다.
:::

:::check[(2)의 $f$가 (가)의 꼴이면서 (나)의 꼴일 수 있을까?]
없습니다. (가)이면 $s$가 일정한 직선은 $s$가 일정한 직선으로 가고, (나)이면 $t$가 일정한 직선으로 갑니다. 한 직선이 두 종류일 수는 없습니다. 순서까지 지키면 (가)는 오른쪽으로 가는 빛을 오른쪽으로 가는 빛으로 보내는 경우이고, (나)는 좌우를 바꾸는 경우입니다.
:::
