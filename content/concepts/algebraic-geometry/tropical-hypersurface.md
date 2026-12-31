---
title: 열대 초곡면
title_en: Tropical Hypersurface
aliases: [트로피컬 초곡면, tropical hypersurface]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "14T15"]
level: undergrad
summary: 최솟값을 주는 항이 둘 이상인 점 전체의 집합을 열대 초곡면이라 한다. 이것은 함수가 아핀이 아닌 점의 집합이고 닫힌집합이며, 함수만으로 정해지고, 곱의 열대 초곡면은 합집합이다. 공집합인 것은 항이 하나뿐일 때이다.
requires: [tropical-polynomial-in-several-variables, tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, closed-set, order-properties-of-reals]
proof: full
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Definition 1.3 과 Example 1.4, p.2, Figure 2, p.3"
    checked: original
    note: "출처는 함수가 미분가능하지 않은 점의 집합으로 정하고, 그것이 최솟값이 적어도 두 번 나오는 점의 집합이라고 이어 적는다. 이 항목은 둘째 말을 정의로 삼는다. Example 1.4 의 열대 직선은 예시 '평면의 열대 직선'의 것이다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3 절 Curves, p.6–7"
    checked: original
    note: "출처는 두 번 이상 최솟값이 나온다는 것과 함수가 일차가 아니라는 것이 같다고 적고, 한 변수이면 근의 집합이라고 적는다. (1)과 (5)에 해당한다. p.7 은 열대 직선이 한 점에서 나가는 세 반직선이라고 적는다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3 절, p.8"
    checked: original
    note: "출처는 열대 초곡면을 함수가 일차가 아닌 점의 집합으로 정하고, 같은 말로 최솟값이 둘 이상의 일차함수에서 나오는 점의 집합이라고 적는다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.1 절, p.9"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 두 열대 다항식의 곱의 열대 곡선이 두 곡선의 합집합이라는 것을 평면의 경우에 적는다. 예시 '두 일차식의 곱'과 같은 생각이다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.1 절과 Example 2.1, p.6"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 서로 다른 두 지수가 같은 값을 주는 점의 집합으로 평면의 경우를 정하고, 세 반직선으로 된 열대 직선을 예로 든다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $F$, $G$는 [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]이다. $A$는 $F$의 지수 집합, $(c_a)$는 계수이고, $A(x) = A_F(x)$와 곱 $F \odot G$는 그 항목의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$은 그 노름이다.

**열대 초곡면.**
$$
\begin{aligned}
V(F) = \{x \in \mathbb{R}^n :\ &A(x)\text{가 원소를} \\
&\text{둘 이상 갖는다}\}
\end{aligned}
$$
를 $F$의 **열대 초곡면**(tropical hypersurface)이라 한다. 다음이 성립한다.

1. (아핀이 아닌 점) $x \in \mathbb{R}^n$이 $V(F)$에 들지 않는 것은 정확히 다음을 만족하는 $u \in \mathbb{R}^n$과 실수 $\varepsilon > 0$이 있을 때이다. $\lVert w \rVert < \varepsilon$인 모든 $w \in \mathbb{R}^n$에서 $F(x + w) = F(x) + \langle u, w \rangle$이다.
2. (닫혀 있고 함수로 정해진다) $V(F)$는 $\mathbb{R}^n$의 [[closed-set|닫힌집합]]이다. $F$와 $G$가 함수로서 같으면 $V(F) = V(G)$이다.
3. (곱) $V(F \odot G) = V(F) \cup V(G)$이다.
4. (공집합인 경우) $V(F) = \emptyset$인 것은 정확히 $A$의 원소가 하나일 때이다. 더 자세히, $a, b \in A$이고 $a \ne b$이면 모든 $p \in \mathbb{R}^n$에 대하여 $p + s(a - b) \in V(F)$인 실수 $s$가 있다.
5. (한 변수) $n = 1$이고 $A$의 원소의 성분이 모두 $0$ 이상이라 하자. $\mathbb{R}^1$의 원소를 그 성분과 같은 것으로 보면 $F$는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]이고, $V(F)$는 그 열대 근 전체의 집합이다.
:::

:::english
$n$ is a natural number and $F$, $G$ are tropical polynomials in $n$ variables. $A$ is the exponent set of $F$ and $(c_a)$ are its coefficients; $A(x) = A_F(x)$ and the product $F \odot G$ are those of that entry. $\langle \cdot, \cdot \rangle$ is the standard inner product and $\lVert \cdot \rVert$ its norm.

**Tropical hypersurface.** The set
$$
\begin{aligned}
V(F) = \{x \in \mathbb{R}^n :\ &A(x)\text{ has at least} \\
&\text{two elements}\}
\end{aligned}
$$
is called the **tropical hypersurface** of $F$. The following hold.

1. (Points where $F$ is not affine) A point $x \in \mathbb{R}^n$ is not in $V(F)$ exactly when there are $u \in \mathbb{R}^n$ and a real number $\varepsilon > 0$ with the following property. $F(x + w) = F(x) + \langle u, w \rangle$ for all $w \in \mathbb{R}^n$ with $\lVert w \rVert < \varepsilon$.
2. (Closed and determined by the function) $V(F)$ is a closed subset of $\mathbb{R}^n$. If $F$ and $G$ are equal as functions, then $V(F) = V(G)$.
3. (Products) $V(F \odot G) = V(F) \cup V(G)$.
4. (The empty case) $V(F) = \emptyset$ exactly when $A$ has one element. More precisely, if $a, b \in A$ and $a \ne b$, then for every $p \in \mathbb{R}^n$ there is a real number $s$ with $p + s(a - b) \in V(F)$.
5. (One variable) Let $n = 1$ and let the components of the elements of $A$ all be $\ge 0$. If the elements of $\mathbb{R}^1$ are identified with their components, then $F$ is a tropical polynomial in one variable and $V(F)$ is the set of all its tropical roots.
:::

## 직관

보통의 초곡면은 다항식의 값이 $0$인 점의 집합입니다. 열대 다항식은 실수에서 $\infty$가 되지 않으므로, 한 변수 때처럼 "가장 두드러진 항이 둘 이상"이라는 조건을 씁니다. 판을 이어 만든 지붕으로 보면 $V(F)$는 지붕의 꺾인 선들을 바닥에 내린 그림자입니다.

(1)은 이 그림이 계수가 아니라 지붕의 모양만으로 정해진다는 말입니다. 꺾이지 않은 곳에서는 지붕이 판 한 장이고, 꺾인 곳에서는 어떤 일차식으로도 맞출 수 없습니다. (3)은 지붕 두 개를 더하면 꺾인 자리가 모두 남는다는 말입니다. 두 함수가 모두 오목해서 꺾임이 서로 지워지지 않기 때문입니다.

(4)는 항이 둘만 있어도 경계가 반드시 생긴다는 말입니다. $a - b$ 방향의 직선을 끝까지 따라가면 한쪽 끝과 다른 쪽 끝에서 이기는 항이 다르므로, 도중에 갈아타는 점이 있습니다.

## 증명

:::idea
(1)은 두 항이 함께 최솟값을 줄 때 그 차의 방향으로 앞뒤로 움직여 보면 됩니다. 아핀 함수라면 앞뒤의 변화가 서로 지워져야 하는데 그렇지 않습니다. (4)는 직선 위로 제한해 한 변수의 기본정리를 씁니다.
:::

:::hint
$a, b \in A(x)$이고 $a \ne b$일 때 $F(x + s(a - b)) + F(x - s(a - b))$를 위에서 어림해 봅시다. 앞에는 $b$의 항을, 뒤에는 $a$의 항을 씁니다.
:::

:::proof
여러 변수의 열대 다항식 항목의 항을 "다항식의 (1)"처럼 적는다.

**(1)의 증명.** $x \notin V(F)$이면 $A(x) = \{a\}$이고, 다항식의 (3)의 $\varepsilon$과 $u = a$가 조건을 만족한다. 거꾸로 $x \in V(F)$인데 그런 $u$와 $\varepsilon$이 있다고 하자. $A(x)$의 서로 다른 두 원소 $a$, $b$를 잡고 $v = a - b$로 둔다. $v \ne 0$이므로 $\langle v, v \rangle > 0$이다. $\lVert sv \rVert < \varepsilon$인 실수 $s > 0$을 잡으면 가정에서 $F(x + sv) + F(x - sv) = 2F(x)$이다. 그런데 다항식의 (1)의 (ii)에 의해 $F(x + sv) \le F(x) + s\langle b, v \rangle$이고 $F(x - sv) \le F(x) - s\langle a, v \rangle$이므로
$$
\begin{aligned}
&F(x + sv) + F(x - sv) \\
&\quad \le 2F(x) - s\langle v, v \rangle < 2F(x)
\end{aligned}
$$
이다. 모순이다.

**(2)의 증명.** $x \notin V(F)$이면 다항식의 (3)에 의해 $\lVert w \rVert < \varepsilon$일 때 $A(x + w) \subseteq A(x)$이고 $A(x)$의 원소가 하나이므로 $x + w \notin V(F)$이다. 따라서 $V(F)$의 여집합은 [[open-set-in-metric-space|열린집합]]이고 $V(F)$는 닫힌집합이다. (1)의 조건은 $F$의 함수만으로 정해지므로 뒤 문장이 나온다.

**(3)의 증명.** 다항식의 (2)에 의해 $A_{F \odot G}(x) = A_F(x) + A_G(x)$이다. $A_F(x) = \{a\}$이고 $A_G(x) = \{b\}$이면 이 집합은 $\{a + b\}$이다. $A_F(x)$가 서로 다른 두 원소 $a$, $a'$을 가지면 $b \in A_G(x)$를 하나 잡을 때 $a + b \ne a' + b$이므로 이 집합은 원소를 둘 이상 갖는다. $A_G(x)$가 원소를 둘 이상 가질 때도 같다.

**(4)의 증명.** $A$의 원소가 하나이면 모든 $A(x)$의 원소가 하나이므로 $V(F) = \emptyset$이다. $a, b \in A$, $a \ne b$, $p \in \mathbb{R}^n$이라 하고 $v = a - b$로 두자. $v \in \mathbb{Z}^n$이고 $\langle a, v \rangle - \langle b, v \rangle = \langle v, v \rangle > 0$이다. $A$는 유한집합이므로 다항식의 (4)의 정수 $N$이 있고, 한 변수 열대 다항식 $\Phi$의 지수 집합은 서로 다른 두 수 $\langle a, v \rangle + N$과 $\langle b, v \rangle + N$을 갖는다. 가장 큰 지수와 가장 작은 지수의 차가 $1$ 이상이므로 [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 (3)에 의해 $\Phi$에는 열대 근 $s$가 있다. 다항식의 (4)에 의해 $A_\Phi(s)$는 $a' \in A(p + sv)$에 대한 $\langle a', v \rangle + N$ 전체의 집합이고 이것이 원소를 둘 이상 가지므로 $A(p + sv)$도 원소를 둘 이상 갖는다. 곧 $p + sv \in V(F)$이다.

**(5)의 증명.** $n = 1$이면 $\langle a, x \rangle$는 두 성분의 곱이므로 $F$와 $A(x)$의 정의가 한 변수 열대 다항식의 것과 같다. 열대 근의 정의는 $A(x)$가 원소를 둘 이상 갖는다는 것이다.
:::

## 예시와 반례

:::example[평면의 열대 직선]
$F(x) = \min\{x_1, x_2, 0\}$이면 $V(F)$는 원점에서 나가는 세 반직선으로 이루어집니다. $x_1 = 0 \le x_2$인 위쪽 반직선, $x_2 = 0 \le x_1$인 오른쪽 반직선, $x_1 = x_2 \le 0$인 왼쪽 아래 반직선입니다. 원점에서는 세 항이 모두 최솟값을 줍니다.
:::

:::example[두 일차식의 곱]
$F(x) = \min\{x_1, 0\}$과 $G(x) = \min\{x_2, 0\}$이면 $V(F)$는 직선 $x_1 = 0$이고 $V(G)$는 직선 $x_2 = 0$입니다. $(F \odot G)(x) = \min\{x_1 + x_2, x_1, x_2, 0\}$의 열대 초곡면은 두 직선의 합집합입니다.
:::

:::counterexample[열대 합의 열대 초곡면은 합집합이 아닌 예]
$F(x) = \min\{x_1, 0\}$, $G(x) = \min\{x_2, 0\}$이라 하고, 두 함수의 최솟값 $\min\{x_1, x_2, 0\}$을 봅시다. 점 $(0, -1)$은 $V(F)$의 점이지만, 이 점에서 최솟값은 $x_2 = -1$ 하나가 줍니다. (3)은 열대 곱에 대한 것이고 열대 합에는 맞지 않습니다.
:::

## 확인 질문

:::check[$F$의 모든 계수에 $5$를 더하면 $V(F)$는 어떻게 됩니까? $F$의 함수를 $2$배한 함수를 주는 $F \odot F$는 어떻습니까?]
둘 다 변하지 않습니다. 앞의 경우 $A(x)$가 그대로입니다. 뒤의 경우 (3)에 의해 $V(F \odot F) = V(F) \cup V(F) = V(F)$입니다.
:::

:::check[$A = \{(0, 0), (2, 0)\}$이고 계수가 $c_{(0,0)} = 6$, $c_{(2,0)} = 0$이면 $V(F)$는 무엇입니까?]
$6 = 2x_1$인 점의 집합, 곧 직선 $x_1 = 3$입니다. (4)에서 $a - b = \pm(2, 0)$이므로 어느 점에서 출발하든 수평으로 움직이면 이 직선과 만납니다.
:::
