---
title: 한 변수 열대 다항식과 열대 근
title_en: Tropical Polynomials in One Variable and Tropical Roots
aliases: [열대 다항식, 열대 근, 열대 근의 중복도, tropical polynomial, tropical root, multiplicity of a tropical root]
kind: definition
field: algebraic-geometry
msc: ["14T10", "12D10"]
level: undergrad
summary: 한 변수 열대 다항식은 기울기가 음이 아닌 정수인 일차함수 유한 개의 최솟값이다. 최솟값을 주는 항이 둘 이상인 점이 열대 근이고, 그 항들의 가장 큰 차수와 가장 작은 차수의 차가 중복도이다. 근과 중복도는 함수만으로 정해지고 곱에서 더해진다.
requires: [tropical-semiring, maximum-of-finite-set, order-properties-of-reals, absolute-value, sumset, number-groups, continuous-function, convex-function]
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "2 절 Polynomials, p.3–6, 3 절 Curves 의 첫 문단, p.6"
    checked: original
    note: "출처는 열대 다항식을 유한 개의 정수 계수 일차함수의 최솟값으로 보고, 연속이고 조각마다 일차이며 오목하다고 적는다. 삼차식에서 일차가 아니게 되는 자리를 그래프의 근이라 부르고, 3 절에서 최솟값이 두 번 이상 나오는 점의 집합을 정한 뒤 변수가 하나이면 그것이 근의 집합이라고 적는다. 중복도라는 말은 쓰지 않고, 겹친 근은 (x ⊕ 1)² 과 같은 인수분해로 나타난다. 반례 '계수가 다른데 함수로서 같은 두 다항식'은 p.6 의 이차식 x² ⊕ 17 ⊙ x ⊕ 2 의 예와 같은 발상이다. 이 항목은 최솟값을 주는 항의 집합으로 근과 중복도를 정하고, 그것이 함수만으로 정해진다는 것을 (3)에서 보인다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.3 절, Definition 1.1 과 그 앞 문단, Example 1.3, p.4"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 두 항이 함께 최댓값을 주는 점을 근으로, 그런 두 항의 차수의 차 가운데 가장 큰 것을 위수로 정한다. 앞 문단에서 그래프가 꺾이는 점과 같고 위수가 양쪽 기울기의 차라고 적는다. (3)에 해당한다. 반례 '계수가 다른데 함수로서 같은 두 다항식'의 두 함수는 Example 1.3 의 0 + x² 과 (0 + x)² 의 부호를 바꾼 것에 해당한다. 출처는 무한대도 근으로 세고, 이 항목은 실수인 근만 센다."
  - ref: grigg-manwaring-tropical-algebra
    loc: "2 절, p.2, 4 절, Definition 4.1 과 그 앞 문단, p.7"
    checked: original
    note: "출처는 계수와 변수를 유리수로 두고, 모든 점에서 값이 같은 두 다항식을 functionally equivalent 라 하여 다항식과 함수를 구별하고, 가운데 계수만 다른 두 이차식을 예로 든다. 4 절에서는 값이 무한대가 되는 점으로는 근을 정할 수 없다고 말한 뒤, 두 항 이상이 최솟값을 주는 점의 집합을 tropical zero locus 라 한다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Example 1.2 (1), Definition 1.3, Example 1.4, p.2"
    checked: original
    note: "출처는 최솟값이 두 번 이상 나오는 점의 집합을 변수가 n 개인 열대 다항식에 대해 정하고, 그것이 미분할 수 없는 점의 집합이라고 적는다. 예시 '이차 다항식 하나'는 근이 1, 2, 4 인 삼차식을 다룬 Example 1.2 (1), Example 1.4 와 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
이 강의에서 $\oplus$와 $\odot$는 [[tropical-semiring|열대 반환]]의 열대 연산이고, $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다. 유한집합의 $\min$과 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값]] 항목의 것이다.

**한 변수 열대 다항식.** $A$가 $\mathbb{Z}_{\ge 0}$의 공집합이 아닌 유한 부분집합이고, $i \in A$마다 실수 $c_i$가 정해져 있다고 하자. $A$와 계수 $(c_i)_{i \in A}$를 합한 것을 **한 변수 열대 다항식**(tropical polynomial in one variable)이라 하고, 이것이 정하는 함수
$$
\begin{aligned}
F(x) &= \bigoplus_{i \in A} c_i \odot x^{\odot i} \\
&= \min_{i \in A}\,(c_i + ix) \qquad (x \in \mathbb{R})
\end{aligned}
$$
와 같은 글자 $F$로 쓴다. $A$를 $F$의 **지수 집합**이라 하고, $m = \min A$, $n = \max A$로 둔다. 두 열대 다항식 $F$, $G$가 **함수로서 같다**는 것은 정확히 모든 실수 $x$에서 $F(x) = G(x)$일 때이다.

**최솟값을 주는 지수.** 실수 $x$에 대하여
$$
A_F(x) = \{i \in A : c_i + ix = F(x)\}
$$
로 둔다. 이것은 공집합이 아닌 유한집합이다. $i_-(x) = \min A_F(x)$, $i_+(x) = \max A_F(x)$로 쓴다.

**열대 근.** 실수 $x$가 $F$의 **열대 근**(tropical root)인 것은 정확히 $A_F(x)$가 원소를 둘 이상 가질 때이다. 이때 자연수 $i_+(x) - i_-(x)$를 열대 근 $x$의 **중복도**(multiplicity)라 한다. 열대 근이 아닌 실수의 중복도는 $0$으로 정한다. 이때에도 중복도는 $i_+(x) - i_-(x)$이다.

**곱.** $F$, $G$가 열대 다항식이고 지수 집합이 $A$, $B$, 계수가 $(c_i)$, $(d_j)$라 하자. **곱** $F \odot G$는 지수 집합이 [[sumset|덧셈집합]] $A + B$이고, $k \in A + B$의 계수가 $i + j = k$인 $i \in A$, $j \in B$ 전체에 걸친 $c_i + d_j$의 최솟값인 열대 다항식이다.

다음이 성립한다. $F$, $G$는 위와 같은 열대 다항식이고 $x$, $y$는 실수이다.

1. (지수는 줄어든다) $x < y$이면 $i_+(y) \le i_-(x)$이다.
2. (유한 개) $x$가 열대 근이면 $i < j$이고 $x = \dfrac{c_i - c_j}{j - i}$인 $i, j \in A$가 있다. 따라서 $F$의 열대 근은 유한 개이다.
3. (함수만으로 정해진다)
   - (i) $x$마다 실수 $\varepsilon > 0$이 있어, $0 < t < \varepsilon$인 모든 실수 $t$에서
     $$
     \begin{aligned}
     F(x + t) &= F(x) + i_-(x)\,t, \\
     F(x - t) &= F(x) - i_+(x)\,t
     \end{aligned}
     $$
     이고 $A_F(x + t) = \{i_-(x)\}$, $A_F(x - t) = \{i_+(x)\}$이다.
   - (ii) $F$와 $G$가 함수로서 같으면, 모든 $x$에서 $i_-(x)$와 $i_+(x)$가 두 다항식에서 같다. 따라서 열대 근과 그 중복도가 같다.
4. (곱)
   - (i) 모든 $x$에서 $(F \odot G)(x) = F(x) + G(x)$이고 $A_{F \odot G}(x) = A_F(x) + A_G(x)$이다.
   - (ii) $F \odot G$에서 $x$의 중복도는 $F$에서의 중복도와 $G$에서의 중복도의 합이다. 특히 $x$가 $F \odot G$의 열대 근인 것은 정확히 $F$의 열대 근이거나 $G$의 열대 근일 때이다.
5. (오목하고 연속이다)
   - (i) $x \le y$이면 $m(y - x) \le F(y) - F(x) \le n(y - x)$이다. $F$는 [[continuous-function|연속함수]]이다.
   - (ii) $F$는 [[convex-function|오목]]하다.
:::

:::english
In this course $\oplus$ and $\odot$ are the tropical operations of the tropical semiring, and $\mathbb{Z}_{\ge 0}$ is the set of all integers $\ge 0$. $\min$ and $\max$ of a finite set are those of the entry on the maximum of a finite set.

**Tropical polynomials in one variable.** Let $A$ be a nonempty finite subset of $\mathbb{Z}_{\ge 0}$, and let a real number $c_i$ be given for each $i \in A$. The set $A$ together with the coefficients $(c_i)_{i \in A}$ is called a **tropical polynomial in one variable**, and it is denoted by the same letter $F$ as the function
$$
\begin{aligned}
F(x) &= \bigoplus_{i \in A} c_i \odot x^{\odot i} \\
&= \min_{i \in A}\,(c_i + ix) \qquad (x \in \mathbb{R})
\end{aligned}
$$
that it defines. $A$ is called the **exponent set** of $F$, and we put $m = \min A$, $n = \max A$. Two tropical polynomials $F$, $G$ are **equal as functions** exactly when $F(x) = G(x)$ for all real $x$.

**Exponents attaining the minimum.** For a real number $x$ put
$$
A_F(x) = \{i \in A : c_i + ix = F(x)\}.
$$
This is a nonempty finite set. We write $i_-(x) = \min A_F(x)$ and $i_+(x) = \max A_F(x)$.

**Tropical roots.** A real number $x$ is a **tropical root** of $F$ exactly when $A_F(x)$ has at least two elements. In this case the natural number $i_+(x) - i_-(x)$ is called the **multiplicity** of the tropical root $x$. The multiplicity of a real number that is not a tropical root is defined to be $0$. Also in this case the multiplicity is $i_+(x) - i_-(x)$.

**Products.** Let $F$, $G$ be tropical polynomials with exponent sets $A$, $B$ and coefficients $(c_i)$, $(d_j)$. The **product** $F \odot G$ is the tropical polynomial whose exponent set is the sumset $A + B$ and whose coefficient at $k \in A + B$ is the minimum of $c_i + d_j$ over all $i \in A$, $j \in B$ with $i + j = k$.

The following hold. $F$, $G$ are tropical polynomials as above and $x$, $y$ are real numbers.

1. (Exponents decrease) If $x < y$, then $i_+(y) \le i_-(x)$.
2. (Finitely many) If $x$ is a tropical root, then there are $i, j \in A$ with $i < j$ and $x = \dfrac{c_i - c_j}{j - i}$. Hence $F$ has finitely many tropical roots.
3. (Determined by the function alone)
   - (i) For each $x$ there is a real number $\varepsilon > 0$ such that for all real $t$ with $0 < t < \varepsilon$
     $$
     \begin{aligned}
     F(x + t) &= F(x) + i_-(x)\,t, \\
     F(x - t) &= F(x) - i_+(x)\,t,
     \end{aligned}
     $$
     and $A_F(x + t) = \{i_-(x)\}$, $A_F(x - t) = \{i_+(x)\}$.
   - (ii) If $F$ and $G$ are equal as functions, then for every $x$ the numbers $i_-(x)$ and $i_+(x)$ are the same for the two polynomials. Hence the tropical roots and their multiplicities are the same.
4. (Products)
   - (i) For all $x$, $(F \odot G)(x) = F(x) + G(x)$ and $A_{F \odot G}(x) = A_F(x) + A_G(x)$.
   - (ii) The multiplicity of $x$ in $F \odot G$ is the sum of its multiplicities in $F$ and in $G$. In particular $x$ is a tropical root of $F \odot G$ exactly when it is a tropical root of $F$ or a tropical root of $G$.
5. (Concave and continuous)
   - (i) If $x \le y$, then $m(y - x) \le F(y) - F(x) \le n(y - x)$. $F$ is a continuous function.
   - (ii) $F$ is concave.
:::

## 직관

요금제가 여러 개인 전화 회사를 떠올려 봅시다. 요금제 $i$는 기본료가 $c_i$이고 한 통화에 $i$원입니다. 통화량이 $x$이면 가장 싼 요금제를 고르므로 내는 돈은 $\min(c_i + ix)$입니다. $x$가 커질수록 통화료가 싼 요금제로 갈아탑니다. (1)이 이 말입니다. 두 요금제가 함께 가장 싸서 갈아타는 통화량이 열대 근이고, 갈아탈 때 통화료가 얼마나 줄어드는지가 중복도입니다.

보통의 다항식에서 근은 값이 $0$이 되는 곳입니다. 열대 연산에서 $0$의 구실을 하는 것은 $\infty$인데, 실수 $x$에서 $F(x)$는 $\infty$가 되지 않습니다. 그래서 다른 성질을 근의 정의로 삼습니다. 여러 항의 합이 $0$이 되려면 가장 큰 항들이 서로 지워져야 하므로, 가장 두드러진 항이 적어도 둘은 있어야 합니다. 이 조건만 남긴 것이 "최솟값을 주는 항이 둘 이상"입니다.

(3)은 정의의 안전장치입니다. 서로 다른 계수가 같은 함수를 줄 수 있으므로, 항으로 정한 근이 함수의 성질인지를 확인해야 합니다. $i_-(x)$는 $x$의 바로 오른쪽에서의 기울기이고 $i_+(x)$는 바로 왼쪽에서의 기울기입니다. 근은 그래프가 꺾이는 곳이고, 중복도는 그 자리에서 기울기가 줄어드는 양입니다.

## 성질의 증명

:::proof
$A$는 공집합이 아닌 유한집합이므로 최솟값 $F(x)$가 있고 $A_F(x)$는 공집합이 아니다.

**(1)의 증명.** $i = i_-(x)$, $j = i_+(y)$라 하자. $i \in A_F(x)$이므로 $c_i + ix \le c_j + jx$이고, $j \in A_F(y)$이므로 $c_j + jy \le c_i + iy$이다. 두 부등식을 더해 정리하면 $(i - j)(y - x) \ge 0$이다. $y - x > 0$이므로 $j \le i$이다.

**(2)의 증명.** $x$가 열대 근이면 $A_F(x)$에 $i < j$인 두 원소가 있고 $c_i + ix = c_j + jx$이다. 따라서 $(j - i)x = c_i - c_j$이다. $A$의 원소의 쌍은 유한 개이므로 이런 $x$도 유한 개이다.

**(3)의 증명.** (i) $i \in A - A_F(x)$마다 $\delta_i = c_i + ix - F(x) > 0$이다. 이런 $i$가 있으면 $\delta_i$들의 최솟값을, 없으면 $1$을 $\delta$라 하고 $\varepsilon = \delta/(n + 1)$로 둔다. $|t| < \varepsilon$이라 하고 $j \in A_F(x)$를 하나 잡자. $i \in A - A_F(x)$이면 $|i - j| \le n$이므로
$$
\begin{aligned}
&(c_i + i(x + t)) - (c_j + j(x + t)) \\
&\quad = \delta_i + (i - j)t \\
&\quad \ge \delta - n|t| > 0
\end{aligned}
$$
이다. 곧 $A_F(x)$ 밖의 지수는 $x + t$에서 최솟값을 주지 않는다. $j \in A_F(x)$이면 $c_j + j(x + t) = F(x) + jt$이므로, $F(x + t)$는 $j \in A_F(x)$에 걸친 $F(x) + jt$의 최솟값이다. $t > 0$이면 이 최솟값은 $j = i_-(x)$에서만 나오고, $t < 0$이면 $j = i_+(x)$에서만 나온다. 둘째 경우의 $t$를 $-t$로 바꾸어 적으면 구하는 식이다.

(ii) $x$에서 $F$와 $G$에 (i)의 $\varepsilon$을 각각 잡고 그 가운데 작은 것보다 작은 $t > 0$을 하나 잡자. $F(x + t) - F(x) = G(x + t) - G(x)$이므로 두 다항식의 $i_-(x)$에 $t$를 곱한 것이 같고, 따라서 $i_-(x)$가 같다. $x - t$를 쓰면 $i_+(x)$도 같다.

**(4)의 증명.** (i) $\mathbb{Z}$는 덧셈에 대해 아벨군이므로([[number-groups|수의 군]]의 (1)) 덧셈집합을 말할 수 있고, $A + B$는 공집합이 아닌 유한집합이며([[sumset|덧셈집합]]의 (1)과 (4)) $\mathbb{Z}_{\ge 0}$에 포함된다. $k \in A + B$의 항의 값은 $i + j = k$인 $(i, j)$에 걸친 $(c_i + ix) + (d_j + jx)$의 최솟값이다. 각 $(i, j)$에서 $c_i + ix \ge F(x)$이고 $d_j + jx \ge G(x)$이므로 이 값은 $F(x) + G(x)$보다 작지 않고, 같은 것은 정확히 $i \in A_F(x)$, $j \in A_G(x)$, $i + j = k$인 $(i, j)$가 있을 때, 곧 $k \in A_F(x) + A_G(x)$일 때이다. $A_F(x) + A_G(x)$는 공집합이 아니므로 최솟값은 $F(x) + G(x)$이고, 그것을 주는 $k$ 전체는 $A_F(x) + A_G(x)$이다.

(ii) $A_F(x) + A_G(x)$의 가장 큰 원소는 두 집합의 가장 큰 원소의 합이고, 가장 작은 원소는 가장 작은 원소의 합이다. 두 식을 빼면 중복도의 등식이다. 중복도는 $0$ 이상이고, 열대 근인 것은 정확히 중복도가 $1$ 이상일 때이므로 뒤 문장이 나온다.

**(5)의 증명.** (i) $i \in A_F(x)$를 잡으면 $F(y) \le c_i + iy = F(x) + i(y - x) \le F(x) + n(y - x)$이다. $j \in A_F(y)$를 잡으면 $F(x) \le c_j + jx = F(y) - j(y - x) \le F(y) - m(y - x)$이다. 따라서 모든 실수 $x$, $y$에서 $|F(y) - F(x)| \le n|y - x|$이다. 양수 $\varepsilon$에 대하여 $|y - x| < \varepsilon/(n + 1)$이면 $|F(y) - F(x)| < \varepsilon$이므로 $F$는 연속이다.

(ii) $-F(x)$는 $i \in A$에 걸친 $-c_i - ix$의 최댓값이다. $x$에서의 값이 $-c_i - ix$인 함수는 아핀 함수이므로 볼록하고(볼록함수의 (5)의 (i)), 유한 개의 볼록함수의 최댓값은 볼록하다(볼록함수의 (2)의 (ii)). 따라서 $-F$가 볼록하고 $F$는 오목하다.
:::

## 예시와 반례

:::example[이차 다항식 하나]
$A = \{0, 1, 2\}$이고 $c_0 = 3$, $c_1 = 1$, $c_2 = 0$이라 합시다. $F(x) = \min\{3,\ 1 + x,\ 2x\}$입니다. $x = 1$에서 세 값은 $3, 2, 2$이므로 $A_F(1) = \{1, 2\}$이고, $x = 2$에서는 $3, 3, 4$이므로 $A_F(2) = \{0, 1\}$입니다. 열대 근은 $1$과 $2$이고 중복도는 모두 $1$입니다. $x < 1$이면 $F(x) = 2x$, $1 < x < 2$이면 $F(x) = 1 + x$, $x > 2$이면 $F(x) = 3$입니다. 기울기가 $2, 1, 0$으로 줄어듭니다.
:::

:::example[두 일차식의 곱]
$F$의 지수 집합이 $\{0, 1\}$이고 계수가 $c_0 = 1$, $c_1 = 0$이면 $F(x) = \min\{1, x\}$이고 열대 근은 $1$입니다. 같은 꼴로 $G(x) = \min\{2, x\}$라 합시다. $F \odot G$의 계수는 차수 $0$에서 $1 + 2 = 3$, 차수 $1$에서 $\min\{1 + 0,\ 0 + 2\} = 1$, 차수 $2$에서 $0$입니다. 위 예의 다항식입니다. 근 $1$과 $2$가 그대로 모입니다.
:::

:::counterexample[계수가 다른데 함수로서 같은 두 다항식]
지수 집합이 모두 $\{0, 1, 2\}$이고 계수가 $(0, 5, 0)$인 $F$와 $(0, 0, 0)$인 $G$를 봅시다(차수 $0$, $1$, $2$의 순서입니다). $x \ge 0$이면 두 함수의 값은 $0$이고 $x \le 0$이면 $2x$이므로 둘은 함수로서 같습니다. 그러나 $A_F(0) = \{0, 2\}$이고 $A_G(0) = \{0, 1, 2\}$입니다. 함수가 정하는 것은 가장 작은 지수와 가장 큰 지수이고, 그 사이의 지수까지는 아닙니다. 중복도는 둘 다 $2$입니다.
:::

:::counterexample[열대 근이 없는 다항식]
$A = \{3\}$, $c_3 = 5$이면 $F(x) = 5 + 3x$이고 모든 $x$에서 $A_F(x) = \{3\}$입니다. 열대 근이 없습니다.
:::

## 확인 질문

:::check[$F(x) = \min\{0, 4 + 3x\}$의 열대 근과 중복도는 무엇입니까?]
지수 집합은 $\{0, 3\}$이고 $0 = 4 + 3x$인 $x = -\dfrac{4}{3}$에서 두 항이 함께 최솟값을 줍니다. 중복도는 $3 - 0 = 3$입니다.
:::

:::check[중복도를 "$A_F(x)$의 원소의 개수에서 $1$을 뺀 것"으로 정하면 무엇이 잘못됩니까?]
함수만으로 정해지지 않습니다. 위의 $(0, 5, 0)$과 $(0, 0, 0)$은 함수로서 같지만, $x = 0$에서 $A_F(0)$의 원소는 두 개이고 $A_G(0)$의 원소는 세 개입니다. 그러면 같은 함수의 같은 근에 $1$과 $2$라는 다른 수가 붙습니다.
:::
