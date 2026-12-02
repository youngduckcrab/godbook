---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "4.6절, 연습문제 4.4, 4.5 (p.90) — 문제 '가우스 합이 정수배의 1일 조건'의 2와 같은 발상(q ≡ 1 (mod p) 이면 법 q 에서 위수가 p 인 원소로 만든 식의 제곱이 p* 와 합동이어서 p* 가 법 q 의 제곱이 된다. 출처는 위수 3 인 원소 c 로 (2c + 1)² = −3, 위수 5 인 원소 c 로 (c + c⁴)² + (c + c⁴) − 1 = 0 을 보이게 한다)"
  - ref: stein-elementary-number-theory
    loc: "4.6절, 연습문제 4.5 (p.90) — 문제 'p = 7의 가우스 합을 두 합으로 나누기'와 같은 발상(위수가 p 인 원소의 거듭제곱 몇 개의 합이 이차방정식을 만족함을 보인다. 출처는 p = 5 의 c + c⁴, 이 문제는 p = 7 의 ζ + ζ² + ζ⁴)"
  - ref: stein-elementary-number-theory
    loc: "4.4절, SAGE Example 4.4.6 (p.83) — 문제 'p = 7의 가우스 합을 두 합으로 나누기'의 3과 같은 값(p = 7 의 가우스 합의 제곱이 −7)"
  - ref: stein-elementary-number-theory
    loc: "4.4절, Definition 4.4.3 뒤 문단 (p.82) — 문제 'ζ를 그 거듭제곱으로 바꾼 가우스 합'과 같은 물음(가우스 합이 ζ 의 선택에 따라 달라질 수 있다는 말)"
added: 2026-12-01
---

:::exercise[가우스 합으로 찾는 법 23의 제곱근]
$F = \mathbb{Z}_{23}$, $p = 11$, $\zeta = [2]$라 하자.

1. $F$가 체이고 $\zeta \in F^{\times}$이며 $\operatorname{ord}(\zeta) = 11$임을 보여라.
2. $n = 1, \dots, 10$에 대하여 $\left(\frac{n}{11}\right)$을 구하라.
3. $\zeta$에 관한 [[gauss-sum|가우스 합]] $\mathfrak{g}_1$을 $[r]$($0 \le r \le 22$) 꼴로 구하라.
4. $\mathfrak{g}_1^2$을 계산해 [[square-of-gauss-sum|가우스 합의 제곱]]의 (3)과 맞춰 보라. 그 결과로 $x^2 \equiv -11 \pmod{23}$인 정수 $x$를 하나 찾고, $0 \le x \le 22$인 그런 $x$를 모두 구하라.
:::

:::solution
$\mathbb{Z}_{23}$의 덧셈과 곱셈은 [[integers-modulo-n|법 n의 정수]]의 (2)의 것이고, $[a] = [b]$인지는 그 항목의 (1)과 [[residues-modulo-n|법 n에 대한 나머지]]의 (3)으로, 곧 $a$와 $b$에서 $23$의 배수를 빼어 $0$ 이상 $22$ 이하로 줄인 수가 같은지로 판정한다. 르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이고 분수가 아니라 정수이다.

**1.** $23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2 = 4 \cdot 5 + 3$이고 $5^2 > 23$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $23$은 소수이고, $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 $11$도 소수이다. [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $F = \mathbb{Z}_{23}$은 체이다. $[2] \ne [0]$이므로 [[field|체]]의 정의에 의해 $\zeta = [2]$는 가역원, 곧 $\zeta \in F^{\times}$이다.

[[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)과 (10)의 (ii)에 의해 $0$ 이상인 정수 $k$에서 $\zeta^k = [2^k]$이다. $2^k$($k = 1, \dots, 11$)는 $2$, $4$, $8$, $16$, $32$, $64$, $128$, $256$, $512$, $1024$, $2048$이고 $32 = 23 + 9$, $64 = 46 + 18$, $128 = 115 + 13$, $256 = 253 + 3$, $512 = 506 + 6$, $1024 = 1012 + 12$, $2048 = 2047 + 1$이며 $46, 115, 253, 506, 1012, 2047$은 $23$에 $2, 5, 11, 22, 44, 89$를 곱한 것이다. 따라서 $\zeta, \zeta^2, \dots, \zeta^{11}$은 차례로
$$
\begin{gathered}
[2],\ [4],\ [8],\ [16],\ [9],\ [18], \\
[13],\ [3],\ [6],\ [12],\ [1]
\end{gathered}
$$
이다. $\zeta^{11} = [1]$이므로 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\zeta$의 위수는 유한하고, 그 항목의 (2)에 의해 $\operatorname{ord}(\zeta)$는 $11$의 양의 약수, 곧 $1$이나 $11$이다. $\zeta = [2] \ne [1]$이므로 위수의 (1)에 의해 $\operatorname{ord}(\zeta) = 11$이다.

**2.** $11 = 2 \cdot 5 + 1$이므로 이차잉여의 (6)의 (ii)에 의해, $11 \nmid n$인 $n$이 법 $11$의 이차잉여인 것은 정확히 $n$이 $1^2, \dots, 5^2$, 곧 $1, 4, 9, 16, 25$ 가운데 하나와 합동일 때이다. 이 다섯을 $11$로 나눈 나머지는 $1, 4, 9, 5, 3$이다($16 = 11 + 5$, $25 = 22 + 3$). $1 \le n \le 10$이면 $11 \nmid n$이고($11 \mid n$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $11 \le n$) $n$ 자신이 $n$의 나머지이므로, 나머지의 (2)에 의해 $n \in \{1, 3, 4, 5, 9\}$이면 이차잉여이고 $n \in \{2, 6, 7, 8, 10\}$이면 이차비잉여이다. 르장드르 기호의 (1)에 의해 $n = 1, 2, \dots, 10$에서 $\left(\frac{n}{11}\right)$은 차례로 $1$, $-1$, $1$, $1$, $1$, $-1$, $-1$, $-1$, $1$, $-1$이다.

**3.** [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $1 \cdot x = x$이고 $(-1) \cdot x = 1 \cdot (-x) = -x$이다. 가우스 합의 정의와 1, 2에 의해, 법 $n$의 정수의 (2)와 (4)로 계산하면
$$
\begin{aligned}
\mathfrak{g}_1 &= [2] - [4] + [8] + [16] \\
&\qquad + [9] - [18] - [13] \\
&\qquad - [3] + [6] - [12] \\
&= [-9] = [14]
\end{aligned}
$$
이다($2 - 4 + 8 + 16 + 9 - 18 - 13 - 3 + 6 - 12 = -9$이고 $-9 + 23 = 14$).

**4.** $\mathfrak{g}_1^2 = [14][14] = [196] = [12]$이다($196 = 8 \cdot 23 + 12$). $11 = 2 \cdot 5 + 1$이므로 $m = 5$이고 $p^* = (-1)^5 \cdot 11 = -11$이며, 군의 거듭제곱의 (7)에 의해 $p^* \cdot [1] = [-11] = [12]$이다($-11 + 23 = 12$). 따라서 $\mathfrak{g}_1^2 = p^* \cdot [1]$이고, 가우스 합의 제곱의 (3)과 맞는다.

$\mathfrak{g}_1 = [14]$이므로 $x = 14$를 보면, $14^2 = 196$이고 $196 - (-11) = 207 = 23 \cdot 9$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $14^2 \equiv -11 \pmod{23}$이다. $23 \mid -11$이면 $23$이 $11$의 양의 약수가 되어 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $23 \le 11$이므로 $23 \nmid -11$이고, $-11$은 법 $23$의 이차잉여이다. [[square-roots-modulo-p|법 p의 제곱근]]의 (2)의 (ii)에 의해, $0 \le x \le 22$이고 $x^2 \equiv -11 \pmod{23}$인 정수 $x$ 전체의 집합 $N_{-11}$은 그 항목의 $x_0$에 대하여 $\{x_0, 23 - x_0\}$이다. $14 \in N_{-11}$이므로 $14 = x_0$이거나 $14 = 23 - x_0$이고, 어느 경우든 $N_{-11} = \{14, 9\}$이다. 실제로 $9^2 = 81 = 4 \cdot 23 - 11$이다.
:::

:::exercise[p = 7의 가우스 합을 두 합으로 나누기]
$F$가 체이고 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = 7$인 원소라 하자.
$$
\begin{aligned}
\alpha &= \zeta + \zeta^2 + \zeta^4, \\
\beta &= \zeta^3 + \zeta^5 + \zeta^6
\end{aligned}
$$
으로 두고, $\mathfrak{g}_1$은 $p = 7$일 때 $\zeta$에 관한 [[gauss-sum|가우스 합]]이다. $-1$은 $F$의 원소 $1$의 덧셈의 역원이다.

1. $\alpha + \beta = -1$이고 $\alpha\beta = 2 \cdot 1$임을 보여라.
2. $\mathfrak{g}_1 = \alpha - \beta = 2 \cdot \alpha + 1$이고 $\alpha^2 + \alpha + 2 \cdot 1 = 0$임을 보여라.
3. [[square-of-gauss-sum|가우스 합의 제곱]]을 쓰지 않고, 2로 $\mathfrak{g}_1^2 = (-7) \cdot 1$을 보여라.
:::

:::solution
$F$는 단위원을 갖는 가환환이므로, 덧셈과 곱셈의 결합법칙·교환법칙·분배법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다. 여러 항의 합의 순서를 바꾸는 것은 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 [[rearranging-finite-sums-in-a-ring|환의 유한 합의 재배열]]의 (2)로 정당화한다. [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (ii)에 의해 $\zeta^k \zeta^l = \zeta^{k+l}$이고, (2)의 (iii)에 의해 $\zeta^7 = 1$, $\zeta^8 = \zeta$, $\zeta^9 = \zeta^2$, $\zeta^{10} = \zeta^3$이다($7 \equiv 0$, $8 \equiv 1$, $9 \equiv 2$, $10 \equiv 3 \pmod 7$). 정수배의 계산에는 [[gauss-sum|가우스 합]]의 (1)을 쓴다. 두 항의 합에 쓴 (1)의 (i)에 의해 정수 $c$, $d$와 $x \in F$에서 $c \cdot x + d \cdot x = (c + d) \cdot x$이고, (1)의 (ii)에 의해 $(c \cdot x)(d \cdot y) = (cd) \cdot (xy)$, $c \cdot (d \cdot x) = (cd) \cdot x$이다. [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $0 \cdot x = 0$, $1 \cdot x = x$, $x + x = 2 \cdot x$이므로 $-(c \cdot x) = 0 \cdot x - c \cdot x = (-c) \cdot x$이다.

**1.** 순서를 바꾸면 $\alpha + \beta = \zeta + \zeta^2 + \zeta^3 + \zeta^4 + \zeta^5 + \zeta^6 = \sum_{n=1}^{6} \zeta^n$이다. $7$은 소수이고($7 = 2 \cdot 3 + 1$, $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)) $7 \nmid 1$이므로, [[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]의 (2)를 $a = 1$에 쓰면 $\alpha + \beta = -1$이다.

환의 유한 합의 재배열의 (6)에 의해 $\alpha\beta$는 $i \in \{1, 2, 4\}$와 $j \in \{3, 5, 6\}$의 아홉 쌍에 대한 $\zeta^i \zeta^j = \zeta^{i+j}$의 합이다. 지수 $i + j$는
$$
\begin{gathered}
1 + 3 = 4,\ 1 + 5 = 6,\ 1 + 6 = 7, \\
2 + 3 = 5,\ 2 + 5 = 7,\ 2 + 6 = 8, \\
4 + 3 = 7,\ 4 + 5 = 9,\ 4 + 6 = 10
\end{gathered}
$$
이므로 아홉 항은 $\zeta^4, \zeta^6, 1, \zeta^5, 1, \zeta, 1, \zeta^2, \zeta^3$이다. 순서를 바꾸면
$$
\begin{aligned}
\alpha\beta &= (1 + 1 + 1) + \sum_{n=1}^{6} \zeta^n \\
&= 3 \cdot 1 + (-1) = 2 \cdot 1
\end{aligned}
$$
이다. 여기서 군의 거듭제곱의 (4)에 의해 $1 + 1 + 1 = 3 \cdot 1$이고, 위의 계산 규칙으로 $-1 = (-1) \cdot 1$, $3 \cdot 1 + (-1) \cdot 1 = 2 \cdot 1$이다.

**2.** $7 = 2 \cdot 3 + 1$이므로 이차잉여의 (6)의 (ii)에 의해, $1 \le n \le 6$인 $n$이 법 $7$의 이차잉여인 것은 정확히 $n$이 $1^2 = 1$, $2^2 = 4$, $3^2 = 9$ 가운데 하나와 합동일 때이다. 이 셋을 $7$로 나눈 나머지는 $1, 4, 2$이므로 $1, 2, 4$는 이차잉여이고 $3, 5, 6$은 이차비잉여이다([[residues-modulo-n|법 n에 대한 나머지]]의 (2)). [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $n = 1, \dots, 6$에서 기호는 차례로 $1, 1, -1, 1, -1, -1$이다. 위의 계산 규칙으로 $(-1) \cdot x = -(1 \cdot x) = -x$이므로
$$
\begin{aligned}
\mathfrak{g}_1 &= \zeta + \zeta^2 - \zeta^3 + \zeta^4 - \zeta^5 - \zeta^6 \\
&= \alpha - \beta
\end{aligned}
$$
이다. 1에 의해 $\beta = -1 - \alpha$이므로 $\mathfrak{g}_1 = \alpha - (-1 - \alpha) = \alpha + \alpha + 1 = 2 \cdot \alpha + 1$이다.

또 1에서 $\alpha + \beta + 1 = 0$이므로 $\alpha + 1 = -\beta$이고, 환의 기본 성질의 (2)에 의해 $\alpha^2 + \alpha = \alpha(\alpha + 1) = \alpha(-\beta) = -(\alpha\beta) = -(2 \cdot 1)$이다. 따라서 $\alpha^2 + \alpha + 2 \cdot 1 = 0$이다.

**3.** 위의 계산 규칙으로 $(2 \cdot \alpha)(2 \cdot \alpha) = 4 \cdot \alpha^2$이고 $(2 \cdot \alpha) \cdot 1 = 1 \cdot (2 \cdot \alpha) = 2 \cdot \alpha$, $2 \cdot \alpha + 2 \cdot \alpha = 4 \cdot \alpha$이므로, 분배법칙으로 전개하면
$$
\begin{aligned}
\mathfrak{g}_1^2 &= (2 \cdot \alpha + 1)^2 \\
&= 4 \cdot \alpha^2 + 4 \cdot \alpha + 1 \\
&= 4 \cdot (\alpha^2 + \alpha) + 1
\end{aligned}
$$
이다(마지막 등식은 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iii)을 두 항에 쓴 것이다). 2에 의해 $\alpha^2 + \alpha = -(2 \cdot 1) = (-2) \cdot 1$이므로, 위의 계산 규칙으로
$$
\begin{aligned}
\mathfrak{g}_1^2 &= 4 \cdot ((-2) \cdot 1) + 1 \cdot 1 \\
&= (-8) \cdot 1 + 1 \cdot 1 = (-7) \cdot 1
\end{aligned}
$$
이다. $7 = 2 \cdot 3 + 1$이므로 $p^* = (-1)^3 \cdot 7 = -7$이고, 이것은 가우스 합의 제곱의 (3)이 말하는 $\mathfrak{g}_1^2 = p^* \cdot 1$과 같다. 이 계산은 어디에서도 $2$로 나누지 않으므로 $2 \cdot 1 = 0$인 체에서도 그대로 성립한다.
:::

:::exercise[ζ를 그 거듭제곱으로 바꾼 가우스 합]
$p$가 홀수인 소수이고 $F$가 체이며 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$인 원소라 하자. $b$가 $p \nmid b$인 정수이고 $\zeta' = \zeta^b$로 둔다. $\zeta$에 관한 [[gauss-sum|가우스 합]]을 $\mathfrak{g}_a$로, $\zeta'$에 관한 가우스 합을 $\mathfrak{g}'_a$로 쓴다.

1. $\operatorname{ord}(\zeta') = p$임을 보여라. 따라서 $\mathfrak{g}'_a$가 정해진다.
2. $\mathfrak{g}'_1 = \left(\frac{b}{p}\right) \cdot \mathfrak{g}_1$이고 $(\mathfrak{g}'_1)^2 = \mathfrak{g}_1^2$임을 보여라.
3. $b$가 법 $p$의 이차비잉여이면 $\mathfrak{g}'_1 = -\mathfrak{g}_1$임을 보이고, 이때 $2 \cdot 1 \ne 0$이면 $\mathfrak{g}'_1 \ne \mathfrak{g}_1$임을 보여라. 또 $1 \le b \le p - 1$인 이차비잉여 $b$가 있음을 보여라.
:::

:::solution
"유한체 항목의 ($k$)"는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 ($k$)이고, "가우스 합의 ($k$)"는 [[gauss-sum|가우스 합]]의 ($k$)이다. 르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이다.

**1.** 유한체 항목의 (2)의 (i)에 의해 $\zeta' \in F^{\times}$이다. 유한체 항목의 (2)의 (ii)에 의해 $(\zeta')^p = (\zeta^b)^p = \zeta^{bp}$이고, $p \mid bp$이므로 유한체 항목의 (2)의 (iii)에 의해 $(\zeta')^p = 1$이다. 따라서 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\zeta'$의 위수는 유한하고, 그 항목의 (2)에 의해 $\operatorname{ord}(\zeta')$는 소수 $p$의 양의 약수, 곧 $1$이나 $p$이다. $p \nmid b$이므로 유한체 항목의 (2)의 (iii)에 의해 $\zeta' = \zeta^b \ne 1$이고, 위수의 (1)에 의해 $\operatorname{ord}(\zeta') \ne 1$이다. 따라서 $\operatorname{ord}(\zeta') = p$이다.

**2.** $1 \le n \le p - 1$인 $n$마다 유한체 항목의 (2)의 (ii)에 의해 $(\zeta')^n = (\zeta^b)^n = \zeta^{bn}$이다. 따라서 $\mathfrak{g}'_1$의 $n$번째 항 $\left(\frac{n}{p}\right) \cdot (\zeta')^n$은 $\mathfrak{g}_b$의 $n$번째 항 $\left(\frac{n}{p}\right) \cdot \zeta^{bn}$과 같고, [[finite-sums-in-a-ring|환의 유한 합]]의 (3)에 의해 $\mathfrak{g}'_1 = \mathfrak{g}_b$이다. 가우스 합의 (4)에 의해 $\mathfrak{g}_b = \left(\frac{b}{p}\right) \cdot \mathfrak{g}_1$이다.

$p \nmid b$이므로 르장드르 기호의 (1)에 의해 $\left(\frac{b}{p}\right)$는 $1$이나 $-1$이고, 어느 경우든 $\left(\frac{b}{p}\right)\left(\frac{b}{p}\right) = 1$이다. 가우스 합의 (1)의 (ii)에 의해
$$
\begin{aligned}
(\mathfrak{g}'_1)^2 &= \left(\left(\frac{b}{p}\right) \cdot \mathfrak{g}_1\right)\left(\left(\frac{b}{p}\right) \cdot \mathfrak{g}_1\right) \\
&= 1 \cdot \mathfrak{g}_1^2 = \mathfrak{g}_1^2
\end{aligned}
$$
이다.

**3.** $b$가 이차비잉여이면 르장드르 기호의 (1)에 의해 $\left(\frac{b}{p}\right) = -1$이고, 2와 [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $\mathfrak{g}'_1 = (-1) \cdot \mathfrak{g}_1 = -\mathfrak{g}_1$이다.

$2 \cdot 1 \ne 0$이라 하고 $\mathfrak{g}'_1 = \mathfrak{g}_1$이라 하자. 그러면 $\mathfrak{g}_1 = -\mathfrak{g}_1$이어서 $\mathfrak{g}_1 + \mathfrak{g}_1 = 0$, 곧 $2 \cdot \mathfrak{g}_1 = 0$이고, [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(2 \cdot 1)\,\mathfrak{g}_1 = 0$이다. [[square-of-gauss-sum|가우스 합의 제곱]]의 (4)에 의해 $\mathfrak{g}_1 \ne 0$이고, [[field|가역원과 체]]의 (3)에 의해 $F$는 정역이므로 $2 \cdot 1 = 0$이 되어 가정에 어긋난다. 따라서 $\mathfrak{g}'_1 \ne \mathfrak{g}_1$이다. ($2 \cdot 1 = 0$이면 모든 $x \in F$에서 $2 \cdot x = (2 \cdot 1)x = 0$이므로 $-\mathfrak{g}_1 = \mathfrak{g}_1$이고, 이때는 $\mathfrak{g}'_1 = \mathfrak{g}_1$이다.)

$p = 2m + 1$이라 하면 [[quadratic-residue|이차잉여]]의 (6)의 (iii)에 의해 $\{1, \dots, p - 1\}$ 안에 법 $p$의 이차비잉여가 있다. 그런 $b$는 이차비잉여의 정의에 의해 $p \nmid b$이다.
:::

:::exercise[가우스 합이 정수배의 1일 조건]
$p$, $q$가 서로 다른 홀수인 소수이고 $p = 2m + 1$, $p^* = (-1)^m p$라 하자. $F$가 표수가 $q$인 체이고 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$인 원소이며, $\mathfrak{g}_1$은 $\zeta$에 관한 [[gauss-sum|가우스 합]]이다.

1. $\mathfrak{g}_1 = k \cdot 1$인 정수 $k$가 있는 것은 정확히 $\left(\frac{p^*}{q}\right) = 1$일 때임을 보여라.
2. $q \equiv 1 \pmod p$이면 $\left(\frac{p^*}{q}\right) = 1$임을 보여라.
3. 2의 결론이 [[quadratic-reciprocity|이차 상호법칙]]의 (2)와 맞음을 확인하라. 또 문제 1의 계산이 1의 한 예임을 설명하라.
:::

:::solution
"유한체 항목의 ($k$)"는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 ($k$)이고, "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$)이다. [[square-of-gauss-sum|가우스 합의 제곱]]의 (3)에 의해 $\mathfrak{g}_1^2 = p^* \cdot 1$이다. $\operatorname{char} F = q$는 소수이므로 유한체 항목의 (3)에 의해, 정수 $k$, $l$에 대하여 $k \cdot 1 = l \cdot 1$인 것은 정확히 $k \equiv l \pmod q$일 때이다.

먼저 $q \nmid p^*$이다. $q \mid p^*$이면 $p^* = qc$인 정수 $c$가 있고, $p = (-1)^m p^* = q\bigl((-1)^m c\bigr)$이므로 $q$는 $p$의 양의 약수이다. $p$는 소수이므로 $q = 1$이거나 $q = p$인데, $q$는 소수여서 $1$이 아니고 $q \ne p$이므로 어긋난다.

**1.** $\mathfrak{g}_1 = k \cdot 1$인 정수 $k$가 있다고 하자. 유한체 항목의 (3)에 의해 $\mathfrak{g}_1^2 = (k \cdot 1)(k \cdot 1) = (k^2) \cdot 1$이고, 이것이 $p^* \cdot 1$과 같으므로 $k^2 \equiv p^* \pmod q$이다. $q \nmid p^*$이므로 [[quadratic-residue|이차잉여]]의 정의에 의해 $p^*$는 법 $q$의 이차잉여이고, 기호의 (1)에 의해 $\left(\frac{p^*}{q}\right) = 1$이다.

거꾸로 $\left(\frac{p^*}{q}\right) = 1$이라 하자. 기호의 (1)과 이차잉여의 정의에 의해 $x^2 \equiv p^* \pmod q$인 정수 $x$가 있다. 유한체 항목의 (3)에 의해 $(x \cdot 1)^2 = (x^2) \cdot 1 = p^* \cdot 1 = \mathfrak{g}_1^2$이다. $F$는 가환환이므로
$$
\begin{aligned}
&(\mathfrak{g}_1 - x \cdot 1)(\mathfrak{g}_1 + x \cdot 1) \\
&\quad = \mathfrak{g}_1^2 - (x \cdot 1)^2 = 0
\end{aligned}
$$
이고([[ring-basic-properties|환의 기본 성질]]의 (4)), [[field|가역원과 체]]의 (3)에 의해 $F$는 정역이므로 $\mathfrak{g}_1 = x \cdot 1$이거나 $\mathfrak{g}_1 = -(x \cdot 1)$이다. [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $0 \cdot 1 = 0$이므로 유한체 항목의 (3)에 의해 $-(x \cdot 1) = 0 \cdot 1 - x \cdot 1 = (-x) \cdot 1$이다. 어느 경우든 $\mathfrak{g}_1 = k \cdot 1$인 정수 $k$($k = x$나 $k = -x$)가 있다.

**2.** 1은 표수가 $q$이고 위수가 $p$인 원소를 갖는 모든 체에서 성립하므로, 그런 체 하나에서 가우스 합이 정수배의 $1$임을 보이면 된다. [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_q$는 체이고, [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{Z}_q = q$이다. 가역원과 체의 (2)의 (iii)에 의해 $\mathbb{Z}_q^{\times} = U(q)$이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (5)와 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $|U(q)| = \varphi(q) = q - 1$이다. $q \equiv 1 \pmod p$이므로 $p \mid q - 1$이고, [[cauchy-theorem|코시 정리]]의 (1)에 의해 $\operatorname{ord}(\eta) = p$인 $\eta \in \mathbb{Z}_q^{\times}$가 있다. $\eta$에 관한 가우스 합은 $\mathbb{Z}_q$의 원소이므로 $[r]$인 정수 $r$이 있고, 군의 거듭제곱의 (7)에 의해 $[r] = r \cdot [1]$이다. 1을 체 $\mathbb{Z}_q$와 $\eta$에 쓰면 $\left(\frac{p^*}{q}\right) = 1$이다.

**3.** 이차 상호법칙의 (2)에 의해 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$이다. $q \equiv 1 \pmod p$이면 기호의 (2)와 (5)에 의해 $\left(\frac{q}{p}\right) = \left(\frac{1}{p}\right) = 1$이므로, 상호법칙도 $\left(\frac{p^*}{q}\right) = 1$을 준다. 2는 이 값을 상호법칙 없이 얻은 것이다.

문제 1은 $p = 11$, $q = 23$인 경우이다. $23 - 1 = 22 = 11 \cdot 2$이므로 $23 \equiv 1 \pmod{11}$이고, 그 문제의 체는 $\mathbb{Z}_{23}$이다. 거기서 $\mathfrak{g}_1 = [14] = 14 \cdot [1]$이었고, 1의 앞 방향의 증명대로 $14^2 \equiv p^* = -11 \pmod{23}$이 되어 $\left(\frac{-11}{23}\right) = 1$이다.
:::

:::exercise[쌍둥이 소수의 르장드르 기호]
$p$가 홀수인 소수이고 $p + 2$도 소수라 하자.

1. $\left(\frac{p}{p+2}\right) = \left(\frac{p+2}{p}\right) = \left(\frac{2}{p}\right)$임을 보여라.
2. 이 값이 $1$인 것은 정확히 $p \equiv 1 \pmod 8$이거나 $p \equiv 7 \pmod 8$일 때임을 보여라.
3. $p = 17$에서 $6^2 \equiv 17 \pmod{19}$이고 $6^2 \equiv 19 \pmod{17}$임을 확인하고 2와 맞춰 보라.
:::

:::solution
르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이고, "기호의 ($k$)"는 그 항목의 ($k$)이다.

**1.** $q = p + 2$로 두자. $p = 2m + 1$이면 $q = 2(m + 1) + 1$이므로 $q$는 홀수인 소수이고, $q - p = 2 \ne 0$이므로 $q \ne p$이다. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$이거나 $p \equiv 3 \pmod 4$이다. $p \equiv 3 \pmod 4$이면 $p = 4c + 3$인 정수 $c$가 있어 $q = 4(c + 1) + 1$이므로 $q \equiv 1 \pmod 4$이다. 따라서 $p \equiv 1 \pmod 4$이거나 $q \equiv 1 \pmod 4$이고, [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$이다. 또 $q - 2 = p = p \cdot 1$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $q \equiv 2 \pmod p$이고, 기호의 (2)에 의해 $\left(\frac{q}{p}\right) = \left(\frac{2}{p}\right)$이다.

**2.** 1과 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 그렇다.

**3.** $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$, $19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 두 수는 소수이다. $6^2 = 36$이고 $36 - 17 = 19 = 19 \cdot 1$, $36 - 19 = 17 = 17 \cdot 1$이므로 $6^2 \equiv 17 \pmod{19}$이고 $6^2 \equiv 19 \pmod{17}$이다. $19 \mid 17$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $19 \le 17$이 되므로 $19 \nmid 17$이고, $19 = 17 \cdot 1 + 2$이고 $0 < 2 < 17$이므로 이차잉여의 (8)의 (i)에 의해 $17 \nmid 19$이다. 따라서 이차잉여의 정의와 기호의 (1)에 의해 $\left(\frac{17}{19}\right) = \left(\frac{19}{17}\right) = 1$이다. $17 = 8 \cdot 2 + 1$이므로 $17 \equiv 1 \pmod 8$이고, 2와 맞는다.
:::

:::exercise[1의 거듭제곱으로 만든 합]
$p$가 홀수인 소수이고 $F$가 체라 하자. [[gauss-sum|가우스 합]]의 정의에서 $\zeta$ 자리에 $1$을 넣은 합을
$$
s = \sum_{n=1}^{p-1} \left(\frac{n}{p}\right) \cdot 1^n
$$
이라 하자.

1. $s = 0$임을 보여라.
2. $p = 2m + 1$, $p^* = (-1)^m p$라 하자. $F = \mathbb{Z}_7$, $p = 5$이면 $1^5 = 1$이지만 $s^2 \ne p^* \cdot 1$임을 보여라. 곧 [[square-of-gauss-sum|가우스 합의 제곱]]의 (3)에서 가정 $\operatorname{ord}(\zeta) = p$를 "$\zeta^p = 1$"로 바꾸면 결론이 성립하지 않을 수 있다.
:::

:::solution
**1.** $1$은 군 $F^{\times}$의 항등원이므로 [[power-in-a-group|군의 거듭제곱]]의 (3)에 의해 모든 정수 $n$에서 $1^n = 1$이다. [[gauss-sum|가우스 합]]의 (1)의 (i)과 [[legendre-symbol|르장드르 기호]]의 (6)에 의해
$$
s = \Bigl(\sum_{n=1}^{p-1} \left(\frac{n}{p}\right)\Bigr) \cdot 1 = 0 \cdot 1 = 0
$$
이다. 마지막 등식은 군의 거듭제곱의 (4)의 $0 \cdot a = 0$이다.

**2.** $7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수이고, [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_7$은 체이다. 1에 의해 $s = [0]$이고 $s^2 = [0][0] = [0]$이다. $5 = 2 \cdot 2 + 1$이므로 $m = 2$이고 $p^* = (-1)^2 \cdot 5 = 5$이며, 군의 거듭제곱의 (7)에 의해 $p^* \cdot [1] = [5]$이다. [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[5] \ne [0]$이므로 $s^2 \ne p^* \cdot [1]$이다.

한편 $[1]^5 = [1]$이지만 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $\operatorname{ord}([1]) = 1 \ne 5$이다. 가우스 합의 제곱의 (3)은 위수가 정확히 $p$인 원소에 대한 것이고, $p$제곱이 $1$인 원소 가운데 $1$ 자신은 그 결론을 만족하지 않는다.
:::
