---
title: 정수의 절댓값으로 하는 비아르키메데스 판정
title_en: A Criterion for Non-Archimedean Absolute Values
aliases: [비아르키메데스 판정, 표수가 0이 아닌 체의 절댓값, criterion for non-archimedean absolute values]
kind: theorem
field: field-theory
msc: ["12J25"]
level: undergrad
summary: "체 위의 절댓값이 비아르키메데스인 것은 정확히 단위원의 정수배의 절댓값이 모두 1 이하일 때이고, 이것은 그 값들이 유계라는 것과도 같다. 따라서 표수가 0 이 아닌 체의 절댓값은 모두 비아르키메데스이고, 비아르키메데스인지는 준동형으로 당겨도 바뀌지 않는다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, field, ring, ring-basic-properties, finite-sums-in-a-ring, binomial-theorem, binomial-coefficient, characteristic-of-a-ring, order-of-a-finite-field, ring-homomorphism, subfield, division-theorem, laws-of-exponents, power-of-a-real-number, nth-root, limits-of-nth-roots, limits-preserve-inequalities, archimedean-property]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.2 Types of Valuations, Lemma 13.2.10 과 그 뒤의 문장, 증명, p.140–141; 14.2 Completeness, Corollary 14.2.4, p.148"
    checked: original
    note: "출처의 진술은 (1)의 (i)과 (ii)가 같다는 것이다. 증명은 (1 + a)ⁿ 을 이항정리로 펼치고 n제곱근의 극한을 쓰는 것으로, 이 항목도 같은 길을 따른다. 출처는 |a| ≤ 1 인 a 에서 |1 + a|ⁿ 을 어림하면서 j = 0 부터 n 까지의 합을 n 이하로 적는데, 이 합의 항은 n + 1 개이다. 이 항목은 n + 1 로 어림하고, 정수배의 값이 유계라는 것만 가정한 (iii)에서 출발한다. Lemma 13.2.10 뒤의 문장은 K 의 표수가 p > 0 일 수 있다는 것을 적는다. (3)은 그 경우에 (1)을 쓴 것이다. Corollary 14.2.4 의 앞부분은 완비화 K_v 에서 비아르키메데스인 것이 K 에서 그런 것과 같다는 것이고, (4)의 특수한 경우이다."
  - ref: semmes-p-adic-numbers
    loc: "p.2, 식 (13), (14); p.3, 식 (17)–(19)"
    checked: original
    note: "출처는 유리수체에서 정수의 값이 모두 1 이하인 것을 non-Archimedian 의 정의로 삼고, 정수의 값이 1 보다 큰 것이 있으면 정수 위에서 유계가 아님을 식 (13)으로 적은 뒤, 식 (17)–(19)의 이항정리로 강한 삼각부등식을 얻는다. 이 항목은 강한 삼각부등식을 정의로 삼는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|$은 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. $1$은 $K$의 단위원이고, 정수 $n$에 대하여 $n \cdot 1 \in K$는 [[ring|환]]의 정수배이다. 비아르키메데스 절댓값과 아르키메데스 절댓값은 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 것이고, 표수 $\operatorname{char} K$는 [[characteristic-of-a-ring|환의 표수]]의 것이다.

1. (판정) 다음 세 조건은 서로 동치이다.
   - (i) $|\cdot|$은 비아르키메데스 절댓값이다.
   - (ii) 모든 자연수 $n$에서 $|n \cdot 1| \le 1$이다.
   - (iii) 모든 자연수 $n$에서 $|n \cdot 1| \le B$인 실수 $B$가 있다.
2. (아르키메데스 절댓값) $|\cdot|$이 아르키메데스 절댓값인 것은 정확히 $|n \cdot 1| > 1$인 자연수 $n$이 있을 때이고, 이때 모든 실수 $B$에 대하여 $|n \cdot 1| > B$인 자연수 $n$이 있다.
3. (표수가 $0$이 아닌 체) $\operatorname{char} K \ne 0$이면 $K$ 위의 모든 절댓값은 비아르키메데스 절댓값이다.
4. (준동형으로 당기기) $F$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $x \in F$에서의 값이 $|\varphi(x)|$인 $F$ 위의 절댓값이 비아르키메데스인 것은 정확히 $|\cdot|$이 비아르키메데스일 때이다. 특히 $F$가 $K$의 [[subfield|부분체]]이면, $|\cdot|$을 $F$로 제한한 절댓값이 비아르키메데스인 것은 정확히 $|\cdot|$이 비아르키메데스일 때이다.
:::

:::english
Let $K$ be a field and $|\cdot|$ an absolute value on $K$. Let $1$ be the unity of $K$, and for an integer $n$ let $n \cdot 1 \in K$ be the integer multiple in the ring $K$. Non-archimedean and archimedean absolute values are as defined earlier, and $\operatorname{char} K$ is the characteristic of $K$.

1. (Criterion) The following three conditions are equivalent.
   - (i) $|\cdot|$ is non-archimedean.
   - (ii) $|n \cdot 1| \le 1$ for every natural number $n$.
   - (iii) There is a real number $B$ with $|n \cdot 1| \le B$ for every natural number $n$.
2. (Archimedean absolute values) $|\cdot|$ is archimedean if and only if there is a natural number $n$ with $|n \cdot 1| > 1$, and in that case for every real number $B$ there is a natural number $n$ with $|n \cdot 1| > B$.
3. (Fields of nonzero characteristic) If $\operatorname{char} K \ne 0$, every absolute value on $K$ is non-archimedean.
4. (Pulling back along a homomorphism) Let $F$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. The absolute value on $F$ with value $|\varphi(x)|$ at $x \in F$ is non-archimedean if and only if $|\cdot|$ is non-archimedean. In particular, if $F$ is a subfield of $K$, the restriction of $|\cdot|$ to $F$ is non-archimedean if and only if $|\cdot|$ is non-archimedean.
:::

## 직관

강한 삼각부등식은 체의 모든 두 원소에 대한 조건입니다. 이 정리는 그것을 $1, 1 + 1, 1 + 1 + 1, \dots$의 값만 보고 판정할 수 있다고 말합니다. 비아르키메데스이면 이 값들이 $1$을 넘지 못한다는 쪽은 쉽습니다. 놀라운 것은 반대쪽입니다.

반대쪽의 요점은 거듭제곱입니다. 삼각부등식만으로 $|x + y|$를 어림하면 최대보다 $2$배까지 커질 수 있지만, $|(x + y)^n|$을 이항정리로 펼치면 항은 $n + 1$개뿐이고 이항계수의 값은 가정에 의해 유계입니다. 그래서 $|x + y|^n$은 최대의 $n$제곱의 $(n + 1)B$배를 넘지 못합니다. $n$제곱근을 취하면 이 여분의 인수가 $1$로 사라집니다. 절댓값이 곱을 곱으로 보낸다는 조건이 여기서 결정적으로 쓰입니다.

## 증명

:::idea
$|x + y|^n = |(x + y)^n|$을 이항정리로 어림한 뒤, 모든 자연수 $n$에서 성립하는 부등식에 $n$제곱근을 취하고 극한을 보냅니다.
:::

:::hint
$t = \max\{|x|, |y|\} > 0$일 때 $s = |x + y|/t$로 두고 $s^n \le (n + 1)B$를 보입니다.
:::

:::hint
표수가 $p \ne 0$이면 $n \cdot 1$은 $n$을 $p$로 나눈 나머지에만 달려 있습니다. $|r \cdot 1| \le r$를 쓰면 유계임을 알 수 있습니다.
:::

:::proof
**(1).** (i)에서 (ii)가 나온다. $n$이 자연수이면 $n \cdot 1 = \sum_{k=1}^{n} 1$이고([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)) $|1| = 1$이므로, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (i)을 $c = 1$로 쓰면 $|n \cdot 1| \le 1$이다. (ii)에서 (iii)은 $B = 1$로 두면 나온다.

(iii)에서 (i)이 나온다. $n = 1$에서 $1 = |1 \cdot 1| \le B$이므로 $B \ge 1$이다. $x, y \in K$이고 $t = \max\{|x|, |y|\}$라 하자. $t = 0$이면 $x = y = 0$이고 $|x + y| = 0 = t$이다. $t > 0$이라 하고 $n$을 자연수라 하자. [[binomial-theorem|이항정리]]의 (1)에 의해
$$
(x + y)^n = \sum_{k=0}^{n} C(n, k) \cdot (x^k y^{n-k})
$$
이다. $0 \le k \le n$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, k)$는 자연수이고, [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $C(n, k) \cdot (x^k y^{n-k})$는 $C(n, k) \cdot 1$과 $x^k y^{n-k}$의 곱이다. 따라서
$$
\begin{aligned}
&|C(n, k) \cdot (x^k y^{n-k})| \\
&\quad = |C(n, k) \cdot 1|\,|x|^k\,|y|^{n-k} \\
&\quad \le B\,t^k\,t^{n-k} = B\,t^n
\end{aligned}
$$
이다. 여기서 $|x|^k \le t^k$, $|y|^{n-k} \le t^{n-k}$는 [[power-of-a-real-number]]의 (6)의 (ii)이다. [[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (iii)과 (2)의 (ii)에 의해
$$
\begin{aligned}
|x + y|^n &= |(x + y)^n| \\
&\le (n + 1)\,B\,t^n
\end{aligned}
$$
이다. $s = |x + y|/t$로 두면 $0 \le s$이고, $n + 1 \le 2n$이므로 모든 자연수 $n$에서
$$
s^n \le (n + 1)B \le 2B\,n
$$
이다. [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 모든 자연수 $n$에서 $s \le \sqrt[n]{2B\,n}$이고, [[limits-of-nth-roots|n제곱근의 극한]]의 (3)에 의해 오른쪽은 $1$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $s \le 1$, 곧 $|x + y| \le t$이다.

**(2).** 앞의 동치는 (1)의 (i)과 (ii)의 동치를 부정한 것이고, 뒤의 문장은 (1)의 (i)과 (iii)의 동치에서 나온다. $|\cdot|$이 비아르키메데스가 아니면 (iii)이 성립하지 않기 때문이다.

**(3).** $p = \operatorname{char} K$라 하면 $p$는 자연수이다. $n$을 자연수라 하고 [[division-theorem|나눗셈 정리]]로 $n = qp + r$, $0 \le r < p$인 정수 $q$, $r$을 얻는다. [[laws-of-exponents|지수법칙]]의 (6)에 의해 $n \cdot 1 = (qp) \cdot 1 + r \cdot 1$이고, $p \mid qp$이므로 [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $(qp) \cdot 1 = 0$이다. 따라서 [[absolute-value-on-a-field|체 위의 절댓값]]의 (2)의 (iii)에 의해 $|n \cdot 1| = |r \cdot 1| \le r < p$이다. 이것은 (1)의 (iii)이다.

**(4).** [[ring-homomorphism|환 준동형]]의 (1)에 의해 모든 자연수 $n$에서 $\varphi(n \cdot 1) = n \cdot \varphi(1) = n \cdot 1$이다. 왼쪽 괄호 안의 $1$은 $F$의 것이고 맨 오른쪽의 $1$은 $K$의 것이다. 따라서 당긴 절댓값의 $n \cdot 1$에서의 값과 $|\cdot|$의 $n \cdot 1$에서의 값이 모든 $n$에서 같고, (1)의 (i)과 (ii)의 동치를 두 절댓값에 쓰면 된다. 부분체의 경우는 포함 함수가 $1$을 $1$로 보내는 환 준동형이라는 것에서 나온다([[subfield|부분체]]의 (3)의 (iii)).
:::

## 예시와 반례

:::example[보통 절댓값과 그 제한]
$\mathbb{R}$의 보통 절댓값에서는 $|n \cdot 1| = n$이 유계가 아닙니다. (2)는 이때 [[archimedean-property|아르키메데스 성질]]의 (1)과 같은 말이 됩니다. (4)에 의해 $\mathbb{R}$이나 $\mathbb{C}$의 보통 절댓값을 어떤 부분체로 제한해도 아르키메데스 절댓값입니다. 부분체의 원소를 하나하나 살피지 않아도 됩니다.
:::

:::example[표수가 소수인 체의 정수배]
$K$가 소수 $p$에 대하여 $\operatorname{char} K = p$인 체이면, $n \cdot 1$은 많아야 $p$개의 값만 갖습니다. 이 값들은 원소가 $p$개인 $K$의 소체를 이룹니다([[order-of-a-finite-field|유한체의 원소 개수]]의 (2)). 유한체의 절댓값은 자명한 것뿐이므로([[absolute-value-on-a-field|체 위의 절댓값]]의 (6)) $p \nmid n$이면 $|n \cdot 1| = 1$이고, $p \mid n$이면 $n \cdot 1 = 0$입니다. 그래서 $|n \cdot 1|$은 $0$이거나 $1$입니다. 이런 $K$ 위의 절댓값은 자명하지 않더라도 언제나 비아르키메데스입니다.
:::

:::counterexample[곱을 곱으로 보내지 않는 함수]
판정에는 절댓값의 조건 가운데 곱에 관한 것이 꼭 필요합니다. $f(x) = \min\{1, |x|_{\infty}\}$로 정한 $f : \mathbb{Q} \to \mathbb{R}$는 $0$에서만 $0$이고 삼각부등식을 만족하며 모든 자연수 $n$에서 $f(n) = 1$입니다. 그러나 $f(1/2 + 1/2) = 1$이고 $\max\{f(1/2), f(1/2)\} = 1/2$이므로 강한 삼각부등식은 성립하지 않습니다. $f(1/2)f(2) = 1/2$이고 $f(1) = 1$이라서 $f$는 절댓값이 아닙니다.
:::

## 확인 질문

:::check[$K$ 위의 절댓값이 $|3 \cdot 1| = 2$를 만족한다면 $|x + y| > \max\{|x|, |y|\}$인 $x$, $y$가 있을까요?]
있습니다. (2)에 의해 이 절댓값은 아르키메데스이고, 그것은 강한 삼각부등식이 깨지는 $x$, $y$가 있다는 뜻입니다. $|1 + 1| > 1$이면 $x = y = 1$이 그런 예이고, $|1 + 1| \le 1$이면 $x = 1 + 1$, $y = 1$에서 $|x + y| = 2 > 1$입니다.
:::

:::check[조건 (iii)을 어떤 실수 $B$로 확인했더니 $B = 100$이었습니다. $|n \cdot 1| = 50$인 $n$이 있을 수 있을까요?]
없습니다. (iii)이 성립하면 (ii)도 성립하므로 모든 $|n \cdot 1|$은 $1$ 이하입니다. 직접 보아도, $|n \cdot 1| = 50$이면 $|n^2 \cdot 1| = 50^2 = 2500$이 되어 $100$을 넘습니다.
:::
