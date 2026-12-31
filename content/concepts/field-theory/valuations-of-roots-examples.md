---
title: 값매김과 퓌죄 급수의 예
title_en: Examples of Valuations and Puiseux Series
aliases: [근의 값매김의 예, 퓌죄 급수의 예, examples of valuations of roots]
kind: proposition
field: field-theory
msc: ["12J25", "14T10"]
level: undergrad
summary: 유리수체의 2진·3진 값매김과 퓌죄 급수체에서 작은 다항식의 열대 근을 계산해 실제 근의 값매김과 견준다. 열대 근의 자리에 근이 없는 경우와, 행렬식의 값매김이 항의 값매김의 최소보다 큰 경우도 본다.
requires: [valuation-on-a-field, tropicalization-of-a-polynomial, tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, valuations-of-roots, irreducibility-by-a-single-tropical-root, puiseux-series-field, newton-puiseux-theorem, tropical-determinant, field]
proof: full
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, Example 2.1 (p.3–4), Definition 2.2와 Example 2.3 (p.4)"
    checked: original
    note: "두 값매김의 예와 열대화의 정의는 출처의 것이다. (1)–(3)처럼 유리수 계수 다항식을 2진 값매김으로 열대화하는 것은 Example 2.3 과 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\operatorname{val}_p$는 [[valuation-on-a-field|체의 값매김]]의 $p$진 값매김이고, $\mathbb{C}\{\{t\}\}$와 그 값매김 $\operatorname{val}$은 [[puiseux-series-field|퓌죄 급수체]]의 것이다. $\operatorname{trop} f$는 [[tropicalization-of-a-polynomial|다항식의 열대화]]이고, 열대 근과 중복도는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식과 열대 근]]의 것이다. 다음이 성립한다.

1. (근이 열대 근에 나타난다) $\mathbb{Q}$에 $\operatorname{val}_2$를 주면 $f = X^3 - 7X^2 + 14X - 8$의 열대 근은 $0$, $1$, $2$이고 중복도는 모두 $1$이다. $f$의 근은 $1$, $2$, $4$이다.
2. (두 삼차식) $\mathbb{Q}$에 $\operatorname{val}_2$를 주면 $X^3 + 2X + 4$의 열대 근은 $\frac{1}{2}$과 $1$이고 중복도는 $2$와 $1$이다. $X^3 + 4X + 4$의 열대 근은 $\frac{2}{3}$ 하나이고 중복도는 $3$이며, 이 다항식은 $\mathbb{Q}$ 위에서 기약이다.
3. (근이 없는 열대 근) $\mathbb{Q}$에 $\operatorname{val}_2$를 주면 $X^2 - 2$의 열대 근은 $\frac{1}{2}$이고, $\operatorname{val}_3$을 주면 $X^2 + 1$의 열대 근은 $0$이다. 두 다항식은 $\mathbb{Q}$에 근을 갖지 않는다. $\frac{1}{2}$은 $\operatorname{val}_2$의 값군의 원소가 아니고, $0$은 $\operatorname{val}_3$의 값군의 원소이다.
4. (퓌죄 급수의 근) $\mathbb{C}\{\{t\}\}$에서 다음이 성립한다.
   - (i) $Y^2 - t$의 근은 $t^{1/2}$과 $-t^{1/2}$이고 열대 근은 중복도가 $2$인 $\frac{1}{2}$이다.
   - (ii) $(Y - 1)^2 - t$의 근은 $1 + t^{1/2}$과 $1 - t^{1/2}$이고 열대 근은 중복도가 $2$인 $0$이다.
   - (iii) $Y^2 - 2Y + t$의 열대 근은 $0$과 $1$이고 중복도는 $1$이다. 두 근은 $1 + g$와 $1 - g$이고, 여기서 $g$는 $g^2 = 1 - t$이고 $g(0) = 1$인 퓌죄 급수이다. $\operatorname{val}(1 + g) = 0$, $\operatorname{val}(1 - g) = 1$이다.
5. (행렬식의 값매김) $K$가 [[field|체]]이고 $\operatorname{val}$이 $K$의 값매김이며 $a, b, c, d \in K$가 모두 $0$이 아니라 하자. $\mu = \min\{\operatorname{val}(a) + \operatorname{val}(d),\ \operatorname{val}(b) + \operatorname{val}(c)\}$로 둔다.
   - (i) $ad - bc \ne 0$이면 $\operatorname{val}(ad - bc) \ge \mu$이다.
   - (ii) $\operatorname{val}(a) + \operatorname{val}(d) \ne \operatorname{val}(b) + \operatorname{val}(c)$이면 $ad - bc \ne 0$이고 등호가 성립한다.
   - (iii) $\mathbb{C}\{\{t\}\}$에서 $a = b = c = 1$, $d = 1 + t^5$이면 $\mu = 0$이고 $\operatorname{val}(ad - bc) = 5$이다.
:::

:::english
Here $\operatorname{val}_p$ is the $p$-adic valuation of $\mathbb{Q}$ and $\operatorname{val}$ is the valuation of the field of Puiseux series $\mathbb{C}\{\{t\}\}$. The following hold.

1. (Roots seen as tropical roots) With $\operatorname{val}_2$ on $\mathbb{Q}$, the tropical roots of $f = X^3 - 7X^2 + 14X - 8$ are $0$, $1$, $2$, each of multiplicity $1$. The roots of $f$ are $1$, $2$, $4$.
2. (Two cubics) With $\operatorname{val}_2$ on $\mathbb{Q}$, the tropical roots of $X^3 + 2X + 4$ are $\frac{1}{2}$ and $1$, of multiplicities $2$ and $1$. The only tropical root of $X^3 + 4X + 4$ is $\frac{2}{3}$, of multiplicity $3$, and this polynomial is irreducible over $\mathbb{Q}$.
3. (Tropical roots without roots) With $\operatorname{val}_2$ the tropical root of $X^2 - 2$ is $\frac{1}{2}$, and with $\operatorname{val}_3$ the tropical root of $X^2 + 1$ is $0$. Neither polynomial has a root in $\mathbb{Q}$. The number $\frac{1}{2}$ is not in the value group of $\operatorname{val}_2$, while $0$ is in the value group of $\operatorname{val}_3$.
4. (Roots in Puiseux series) In $\mathbb{C}\{\{t\}\}$:
   - (i) $Y^2 - t$ has the roots $t^{1/2}$ and $-t^{1/2}$ and the tropical root $\frac{1}{2}$ of multiplicity $2$.
   - (ii) $(Y - 1)^2 - t$ has the roots $1 + t^{1/2}$ and $1 - t^{1/2}$ and the tropical root $0$ of multiplicity $2$.
   - (iii) $Y^2 - 2Y + t$ has the tropical roots $0$ and $1$, each of multiplicity $1$. Its roots are $1 + g$ and $1 - g$, where $g$ is the Puiseux series with $g^2 = 1 - t$ and $g(0) = 1$; $\operatorname{val}(1 + g) = 0$ and $\operatorname{val}(1 - g) = 1$.
5. (Valuation of a determinant) Let $K$ be a field with a valuation $\operatorname{val}$, let $a, b, c, d \in K$ be nonzero, and put $\mu = \min\{\operatorname{val}(a) + \operatorname{val}(d),\ \operatorname{val}(b) + \operatorname{val}(c)\}$.
   - (i) If $ad - bc \ne 0$, then $\operatorname{val}(ad - bc) \ge \mu$.
   - (ii) If $\operatorname{val}(a) + \operatorname{val}(d) \ne \operatorname{val}(b) + \operatorname{val}(c)$, then $ad - bc \ne 0$ and equality holds.
   - (iii) In $\mathbb{C}\{\{t\}\}$, if $a = b = c = 1$ and $d = 1 + t^5$, then $\mu = 0$ and $\operatorname{val}(ad - bc) = 5$.
:::

## 직관

앞의 항목들은 계수의 크기에서 근의 크기를 읽는 법을 말했습니다. 여기서는 손으로 풀 수 있는 다항식으로 그 말이 맞는지 하나씩 봅니다. 예측과 답안을 나란히 놓는 셈입니다.

(3)과 (4)의 차이를 눈여겨보세요. 열대 근은 계수만으로 언제나 계산되지만, 그 자리에 근이 있는지는 체가 정합니다. $\mathbb{Q}$에서는 값군에 없는 수여서 근이 없을 수도 있고($X^2 - 2$), 값군에 있는 수인데도 근이 없을 수 있습니다($X^2 + 1$). 퓌죄 급수체에서는 이런 일이 없습니다.

(5)는 덧셈에서 큰 항끼리 지워지는 일이 행렬식에서도 일어난다는 것을 보여 줍니다. 최솟값을 주는 곱이 하나이면 지워질 상대가 없습니다. $\mu$는 네 원소의 값매김을 성분으로 하는 행렬의 [[tropical-determinant|열대 행렬식]]입니다.

## 증명

:::idea
열대 근은 계수의 값매김을 적고 두 항이 함께 최소가 되는 자리를 찾아 구한다. 근은 인수분해나 제곱근으로 직접 구한다.
:::

:::hint
이차식과 삼차식에서는 열대 근의 후보마다 네 개 이하의 수를 비교하면 된다. 중복도의 합이 차수와 같으면(상수항이 $0$이 아닐 때) 빠진 것이 없다.
:::

:::proof
상수항이 $0$이 아닌 차수 $n$의 다항식의 열대화에서 지수의 최솟값은 $0$, 최댓값은 $n$이므로 열대 근의 중복도의 합은 $n$이다([[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 (3)). 따라서 중복도의 합이 $n$이 되도록 열대 근을 찾으면 그것이 전부이다. 아래에서 이것을 쓴다.

**(1)** $\operatorname{val}_2(-8) = 3$, $\operatorname{val}_2(14) = 1$, $\operatorname{val}_2(-7) = 0$, $\operatorname{val}_2(1) = 0$이므로 열대화는 $\min\{3, 1 + x, 2x, 3x\}$이다. 네 수는 $x = 0$에서 $3, 1, 0, 0$, $x = 1$에서 $3, 2, 2, 3$, $x = 2$에서 $3, 3, 4, 6$이다. 따라서 $0$, $1$, $2$는 중복도가 $1$인 열대 근이고, 이것이 전부이다. $f = (X - 1)(X - 2)(X - 4)$이다.

**(2)** $X^3 + 2X + 4$의 열대화는 $\min\{2, 1 + x, 3x\}$이다. $x = \frac{1}{2}$에서 세 수는 $2, \frac{3}{2}, \frac{3}{2}$이므로 최솟값을 주는 지수는 $1$, $3$이고 중복도는 $2$이다. $x = 1$에서는 $2, 2, 3$이므로 지수 $0$, $1$이고 중복도는 $1$이다. $X^3 + 4X + 4$의 열대화는 $\min\{2, 2 + x, 3x\}$이고, $x = \frac{2}{3}$에서 $2, \frac{8}{3}, 2$이므로 지수 $0$, $3$이고 중복도는 $3$이다. 기약인 것은 [[irreducibility-by-a-single-tropical-root|열대 근이 하나인 다항식의 기약성]]의 (1)에서 $h = 2$, $n = 3$일 때이다. $i = 1$의 부등식은 $2 \ge 2 - \frac{2}{3}$이다.

**(3)** 열대화는 각각 $\min\{1, 2x\}$와 $\min\{0, 2x\}$이다. $X^2 - 2$는 앞의 항목의 (3)에 의해 기약이므로($\gcd(1, 2) = 1$) 근이 없다. 유리수 $z$에서 $z^2 + 1 > 0$이므로 $X^2 + 1$도 근이 없다. 두 값군은 모두 $\mathbb{Z}$이다.

**(4)** (i) $(t^{1/2})^2 = t$이고, 열대화 $\min\{1, 2x\}$의 열대 근은 $\frac{1}{2}$이다. (ii) 전개하면 $Y^2 - 2Y + (1 - t)$이고 $\operatorname{val}(1 - t) = \operatorname{val}(-2) = 0$이므로 열대화는 $\min\{0, x, 2x\}$이다. $x = 0$에서 세 지수가 모두 최솟값을 주므로 중복도는 $2$이다. (iii) 열대화 $\min\{1, x, 2x\}$는 $x = 1$에서 지수 $0$, $1$이, $x = 0$에서 지수 $1$, $2$가 최솟값을 준다. [[newton-puiseux-theorem|뉴턴–퓌죄 정리]]의 (2)에 의해 $1 - t$의 제곱근은 둘이고 값매김은 $0$이며, 한 제곱근을 $g$라 하면 다른 것은 $-g$이다. $g(0)^2 = 1$이므로 부호를 골라 $g(0) = 1$로 할 수 있다. $(Y - 1)^2 = 1 - t$의 근은 $1 + g$와 $1 - g$이다. $1 + g$의 $0$에서의 값은 $2$이므로 $\operatorname{val}(1 + g) = 0$이다. 두 근의 곱은 $t$이므로 $\operatorname{val}(1 - g) = 1$이다.

**(5)** $\operatorname{val}(-bc) = \operatorname{val}(b) + \operatorname{val}(c)$이므로 (i)과 (ii)는 값매김의 정의와 체의 값매김의 (2)이다. (iii)에서 $ad - bc = t^5$이고, $\operatorname{val}(1 + t^5) = 0$이므로 $\mu = 0$이다.
:::

## 예시와 반례

:::example[근의 값매김을 두 소수에서 읽기]
$f = X^3 - 7X^2 + 14X - 8$에 $\operatorname{val}_7$을 주면 계수의 값매김은 차수가 낮은 쪽부터 $0$, $1$, $1$, $0$이고 열대 근은 중복도가 $3$인 $0$입니다. 근 $1$, $2$, $4$가 모두 $7$로 나누어떨어지지 않는다는 것만 알려 줍니다. 같은 다항식도 값매김을 바꾸면 보이는 것이 달라집니다.
:::

:::example[로랑 급수체 위의 이항식]
$\mathbb{C}\{\{t\}\}$의 부분체 $\mathbb{C}((t))$에서 값군은 $\mathbb{Z}$이고 $\operatorname{val}(t) = 1$입니다. 열대 근이 하나인 다항식의 기약성의 (3)에 의해 모든 $n \ge 1$에서 $Y^n - t$는 $\mathbb{C}((t))$ 위에서 기약입니다. $\mathbb{C}\{\{t\}\}$ 위에서는 $Y - t^{1/n}$으로 나누어떨어집니다. 이 체의 값군은 $\mathbb{Q}$이므로 그 판정법을 쓸 수 없습니다.
:::

:::counterexample[중복도가 2 인 열대 근이 중근에서 온 것이 아닌 예]
(4)의 (ii)에서 열대 근 $0$의 중복도는 $2$이지만 $(Y - 1)^2 - t$의 두 근 $1 + t^{1/2}$과 $1 - t^{1/2}$은 서로 다릅니다. 열대 근의 중복도는 값매김이 같은 근의 개수이고, 근 하나의 중복도가 아닙니다.
:::

## 확인 질문

:::check[Y² − 2Y + t 의 근 1 − g 는 어떤 항으로 시작할까요?]
$\frac{1}{2}t$입니다. $1 - g = t/(1 + g)$이고 $1 + g$의 $0$에서의 값이 $2$이기 때문입니다. $\operatorname{val}(1 - g) = 1$이라는 것과 맞습니다.
:::

:::check[(5)의 (ii)에서 두 합이 같으면 등호는 언제나 깨질까요?]
아닙니다. $\mathbb{Q}$에 $\operatorname{val}_3$을 주고 $a = d = 1$, $b = 1$, $c = -1$로 두면 $\mu = 0$이고 $ad - bc = 2$의 값매김도 $0$입니다. 두 합이 같으면 등호가 성립할 수도, 깨질 수도 있습니다.
:::
