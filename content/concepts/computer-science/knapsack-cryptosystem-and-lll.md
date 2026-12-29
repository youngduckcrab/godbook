---
title: 배낭 암호와 LLL
title_en: Knapsack Cryptosystems and LLL
aliases: [머클–헬먼 암호, 초증가 수열, 밀도가 낮은 부분집합의 합, Merkle–Hellman cryptosystem, superincreasing sequence, low-density subset sum]
kind: theorem
field: computer-science
msc: ["94A60", "11Y16", "11H06"]
level: undergrad
summary: "앞의 항을 모두 더한 것보다 큰 항이 이어지는 수열에서는 부분집합의 합 문제가 쉽게 풀리고, 이것을 법 m 의 곱셈으로 가린 것이 머클–헬먼 암호이다. 수들이 아주 클 때에는 거의 모든 수열에서 LLL 축소 기저의 첫 벡터가 답을 준다."
proof: full
requires: [congruence-modulo-n, lll-reduced-basis, inverse-modulo-n, congruence-arithmetic]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec05, Knapsack Cryptography 절과 Lattice Attacks on Knapsack Cryptography 절, lec05 - Knapsack Cryptanalysis.tex:28–76, 91–147"
    checked: original
    note: "(3)은 출처의 라가리아스, 오들리즈코, 프리즈의 정리이다. 출처는 수를 고르게 무작위로 고를 때의 확률로 적고, 이 항목은 조건에 어긋나는 수열의 개수로 적는다. 출처는 첫 벡터가 답의 정수배라고 하고, 이 항목은 기저의 벡터라는 것을 써서 답이거나 답의 부호를 바꾼 것임을 보인다. 출처의 암호에는 순서를 섞는 치환이 있고 여기서는 뺐다. 밀도와 그 뒤의 개선은 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$r$는 자연수이다. 같은 길이의 정수의 열 $a = (a_1, \dots, a_r)$와 $x = (x_1, \dots, x_r)$에 대하여 $\langle a, x \rangle = a_1x_1 + \cdots + a_rx_r$이다. 합동은 [[congruence-modulo-n|법 m 합동]]이다.

**초증가 수열.** 자연수의 열 $b_1, \dots, b_r$가 **초증가**(superincreasing)인 것은 정확히 $1 \le i \le r$인 모든 $i$에서 $b_i > b_1 + \cdots + b_{i-1}$일 때이다($i = 1$이면 오른쪽은 $0$이다).

**머클–헬먼 암호.** 초증가 수열 $b = (b_1, \dots, b_r)$, 자연수 $m > b_1 + \cdots + b_r$, $m$과 서로소인 정수 $w$를 비밀로 정하고, $wb_i$를 $m$으로 나눈 나머지를 $a_i$라 하여 $a = (a_1, \dots, a_r)$를 공개한다. $x \in \{0, 1\}^r$의 **암호문**은 $s = \langle a, x \rangle$이다.

**수열이 정하는 격자.** $a$가 자연수의 열이고 $x \in \{0, 1\}^r$, $x \ne 0$이며 $s = \langle a, x \rangle$라 하자. $\beta$가 자연수일 때 $\mathbb{R}^{r+1}$의 벡터
$$
\begin{aligned}
g_i &= (e_i, \beta a_i) \quad (1 \le i \le r), \\
g_{r+1} &= (0, \dots, 0, -\beta s)
\end{aligned}
$$
를 $\mathbb{Z}$-기저로 하는 격자를 $\mathfrak{L}_{\beta}(a, s)$로 쓴다. $e_1, \dots, e_r$는 $\mathbb{R}^r$의 표준기저이고 $(e_i, \beta a_i)$는 $e_i$ 뒤에 성분 $\beta a_i$를 붙인 벡터이다. $s > 0$이므로 이 벡터들은 $\mathbb{R}^{r+1}$의 기저이다.

다음이 성립한다.

1. (초증가 수열은 큰 것부터) $b_1, \dots, b_r$가 초증가이고 $c$가 $0$ 이상인 정수라 하자. $c_r = c$로 두고 $i = r, r - 1, \dots, 1$의 차례로, $c_i \ge b_i$이면 $x_i = 1$, 아니면 $x_i = 0$으로 정하고 $c_{i-1} = c_i - x_ib_i$로 둔다. $\langle b, y \rangle = c$인 $y \in \{0, 1\}^r$가 있는 것은 정확히 $c_0 = 0$일 때이고, 그때 그런 $y$는 $x$ 하나뿐이다.
2. (바르게 풀린다) 머클–헬먼 암호에서 $ww' \equiv 1 \pmod m$인 정수 $w'$을 잡고 $w's$를 $m$으로 나눈 나머지를 $c$라 하면 $c = \langle b, x \rangle$이다. 따라서 $c$에 (1)을 쓰면 $x$를 얻는다.
3. (수가 클 때의 LLL) $x \in \{0, 1\}^r$, $x \ne 0$을 정하고, $X$와 $\beta$가 자연수이며 $\beta^2 > r2^r$이라 하자. $a \in \{1, \dots, X\}^r$ 가운데 다음 두 조건을 모두 만족하는 것은 $2^{r+2}\beta^{r+1}X^{r-1}$개 이하이다.
   - $s = \langle a, x \rangle$에 대하여 $2s \ge a_1 + \cdots + a_r$이다.
   - $\mathfrak{L}_{\beta}(a, s)$의 어떤 [[lll-reduced-basis|LLL 축소 기저]]의 첫 벡터가 $(x, 0)$도 $-(x, 0)$도 아니다.

   특히 $\beta = 2^r$으로 두면 이런 $a$가 $\{1, \dots, X\}^r$에서 차지하는 비율은 $\dfrac{2^{r^2 + 2r + 2}}{X}$ 이하이다.
:::

:::english
$r$ is a natural number. For integer sequences $a = (a_1, \dots, a_r)$ and $x = (x_1, \dots, x_r)$ of the same length, $\langle a, x \rangle = a_1x_1 + \cdots + a_rx_r$. Congruences are modulo $m$.

**Superincreasing sequences.** A sequence of natural numbers $b_1, \dots, b_r$ is **superincreasing** if and only if $b_i > b_1 + \cdots + b_{i-1}$ for all $i$ with $1 \le i \le r$ (for $i = 1$ the right side is $0$).

**The Merkle–Hellman cryptosystem.** Choose as secrets a superincreasing sequence $b = (b_1, \dots, b_r)$, a natural number $m > b_1 + \cdots + b_r$ and an integer $w$ coprime to $m$; let $a_i$ be the remainder of $wb_i$ on division by $m$ and publish $a = (a_1, \dots, a_r)$. The **ciphertext** of $x \in \{0, 1\}^r$ is $s = \langle a, x \rangle$.

**The lattice attached to a sequence.** Let $a$ be a sequence of natural numbers, $x \in \{0, 1\}^r$, $x \ne 0$, and $s = \langle a, x \rangle$. For a natural number $\beta$ let $\mathfrak{L}_{\beta}(a, s)$ be the lattice in $\mathbb{R}^{r+1}$ with $\mathbb{Z}$-basis
$$
\begin{aligned}
g_i &= (e_i, \beta a_i) \quad (1 \le i \le r), \\
g_{r+1} &= (0, \dots, 0, -\beta s).
\end{aligned}
$$
Here $e_1, \dots, e_r$ is the standard basis of $\mathbb{R}^r$ and $(e_i, \beta a_i)$ is $e_i$ followed by the entry $\beta a_i$. Since $s > 0$, these vectors form a basis of $\mathbb{R}^{r+1}$.

The following hold.

1. (Superincreasing sequences: largest first) Let $b_1, \dots, b_r$ be superincreasing and $c$ an integer $\ge 0$. Put $c_r = c$, and in the order $i = r, r - 1, \dots, 1$ let $x_i = 1$ if $c_i \ge b_i$ and $x_i = 0$ otherwise, and $c_{i-1} = c_i - x_ib_i$. There is $y \in \{0, 1\}^r$ with $\langle b, y \rangle = c$ if and only if $c_0 = 0$, and then $x$ is the only such $y$.
2. (Correct decryption) In the Merkle–Hellman cryptosystem take an integer $w'$ with $ww' \equiv 1 \pmod m$, and let $c$ be the remainder of $w's$ on division by $m$. Then $c = \langle b, x \rangle$. Hence (1) applied to $c$ yields $x$.
3. (LLL for large numbers) Fix $x \in \{0, 1\}^r$, $x \ne 0$, and let $X$ and $\beta$ be natural numbers with $\beta^2 > r2^r$. At most $2^{r+2}\beta^{r+1}X^{r-1}$ of the $a \in \{1, \dots, X\}^r$ satisfy both of the following conditions.
   - $2s \ge a_1 + \cdots + a_r$, where $s = \langle a, x \rangle$.
   - The first vector of some LLL-reduced basis of $\mathfrak{L}_{\beta}(a, s)$ is neither $(x, 0)$ nor $-(x, 0)$.

   In particular, for $\beta = 2^r$ the proportion of such $a$ in $\{1, \dots, X\}^r$ is at most $\dfrac{2^{r^2 + 2r + 2}}{X}$.
:::

## 직관

[[subset-sum-problem|부분집합의 합 문제]]는 NP 완전이지만, 모든 입력이 어려운 것은 아닙니다. $1, 2, 4, 8$처럼 항이 앞의 합보다 늘 크면 큰 것부터 넣을지 말지를 곧바로 정할 수 있습니다. 앞의 것을 모두 모아도 지금 항 하나를 대신하지 못하기 때문입니다.

머클과 헬먼의 생각은 이 쉬운 문제를 어려워 보이는 문제로 바꾸는 것이었습니다. 법 $m$으로 $w$를 곱하면 커지던 항들이 뒤섞입니다. $w$와 $m$을 아는 사람은 $w'$을 곱해 되돌릴 수 있습니다.

그런데 부분집합의 합의 답 $x$는 격자의 짧은 벡터가 됩니다. $\mathfrak{L}_{\beta}(a, s)$의 원소는 $(z, \beta(\langle a, z \rangle - z_{r+1}s))$의 꼴이고, $z = x$, $z_{r+1} = 1$이면 마지막 성분이 사라져 노름이 $\sqrt{r}$ 이하입니다. $\beta$를 크게 두면 마지막 성분이 $0$이 아닌 원소는 모두 길어집니다. 수가 아주 크면 $\langle a, z \rangle$가 우연히 $s$의 배수가 되는 짧은 $z$가 드물어서, 짧은 벡터가 사실상 $\pm(x, 0)$뿐이고 LLL 이 그것을 찾습니다.

(3)의 첫 조건은 큰 제한이 아닙니다. $2s < a_1 + \cdots + a_r$이면 $s$ 대신 $a_1 + \cdots + a_r - s$를 쓰면 됩니다. 이것은 $0$과 $1$을 서로 바꾼 $x$의 암호문이고, 그것을 찾으면 $x$도 압니다. (3)은 $a$를 고르게 고를 때의 말이므로 머클–헬먼 암호의 $a$에 그대로 쓸 수 있는 것은 아닙니다.

## 증명

:::idea
(3)에서는 첫 벡터의 마지막 성분이 $0$임을 길이로 보이고, 나쁜 $a$를 계수의 벡터 $(z, y)$마다 셉니다. $(z, y)$를 정하면 $a$는 $0$이 아닌 일차식의 근이어야 합니다.
:::

:::hint
(1)에서 $c = \langle b, y \rangle$이고 $y_r = 0$이면 $c$와 $b_r$ 가운데 어느 것이 큽니까?
:::

:::hint
(3)에서 $(x, 0)$은 격자의 원소이고 노름의 제곱이 $r$ 이하입니다. LLL 축소 기저의 첫 벡터는 얼마나 짧습니까?
:::

:::proof
**1의 증명.** $c = c_0 + x_1b_1 + \cdots + x_rb_r$이므로 $c_0 = 0$이면 $\langle b, x \rangle = c$이다. 거꾸로 $\langle b, y \rangle = c$인 $y \in \{0, 1\}^r$가 있다고 하자. $i = r, r - 1, \dots, 0$의 차례로
$$
c_i = y_1b_1 + \cdots + y_ib_i
$$
임을 보인다. $i = r$이면 가정이다. $i \ge 1$에서 성립한다고 하자. $y_i = 1$이면 $c_i \ge b_i$이므로 $x_i = 1$이다. $y_i = 0$이면 $c_i \le b_1 + \cdots + b_{i-1} < b_i$이므로 $x_i = 0$이다. 어느 경우나 $x_i = y_i$이고 $c_{i-1} = c_i - y_ib_i$이므로 $i - 1$에서도 성립한다. $i = 0$이면 $c_0 = 0$이고, 그 사이에 $y = x$를 보였다.

**2의 증명.** $w'$은 [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 있다. $a_i \equiv wb_i \pmod m$이므로 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1), (2)에 의해
$$
\begin{aligned}
w's &\equiv w'(wb_1x_1 + \cdots + wb_rx_r) \\
&\equiv \langle b, x \rangle \pmod m
\end{aligned}
$$
이다. $0 \le \langle b, x \rangle \le b_1 + \cdots + b_r < m$이므로 $\langle b, x \rangle$는 $w's$를 $m$으로 나눈 나머지이다.

**3의 증명.** $a$가 두 조건을 만족한다고 하고, 둘째 조건의 첫 벡터를 $v$라 하자. $v = z_1g_1 + \cdots + z_rg_r + yg_{r+1}$인 정수 $z_1, \dots, z_r$, $y$가 있고, $z = (z_1, \dots, z_r)$로 두면
$$
v = \bigl(z, \beta(\langle a, z \rangle - ys)\bigr)
$$
이다.

$x_1g_1 + \cdots + x_rg_r + g_{r+1} = (x, 0)$은 $0$이 아닌 격자의 원소이고 노름의 제곱이 $r$ 이하이다. LLL 축소 기저의 (2)의 첫 부등식에 $k = r + 1$을 넣으면 $\lVert v \rVert^2 \le r2^r < \beta^2$이다. $v$의 마지막 성분은 $\beta$의 배수이고 절댓값이 $\beta$보다 작으므로 $0$이다. 곧 $\langle a, z \rangle = ys$이고, 모든 $i$에서 $|z_i| \le \beta - 1$이다. 첫 조건에 의해
$$
\begin{aligned}
|y|s &\le |z_1|a_1 + \cdots + |z_r|a_r \\
&< \beta(a_1 + \cdots + a_r) \le 2\beta s
\end{aligned}
$$
이므로 $|y| \le 2\beta - 1$이다.

$z \ne yx$임을 보인다. $z = yx$이면 $v = y(x, 0)$이다. $(x, 0)$은 격자의 원소이므로 $v$를 첫 벡터로 하는 $\mathbb{Z}$-기저로 쓸 수 있고, 그 첫 계수를 $j$라 하면 $(x, 0)$이 $v$의 $\frac{1}{y}$배이므로($v \ne 0$이므로 $y \ne 0$이다) $\frac{1}{y} = j$는 정수이다. 따라서 $y = \pm 1$이고 $v = \pm(x, 0)$이 되어 둘째 조건에 어긋난다.

그러므로 $a$는 $z \ne yx$, $|z_i| \le \beta - 1$, $|y| \le 2\beta - 1$이고
$$
\langle a, z - yx \rangle = \langle a, z \rangle - ys = 0
$$
인 정수 $z_1, \dots, z_r$, $y$를 가진다. 이런 $(z, y)$를 하나 정하면 $z - yx$에는 $0$이 아닌 성분이 있다. 그 번호를 $i$라 하면 $a_i$는 나머지 $r - 1$개의 $a_j$로 정해지므로, 이 등식을 만족하는 $a \in \{1, \dots, X\}^r$는 $X^{r-1}$개 이하이다. $(z, y)$는 $(2\beta - 1)^r(4\beta - 1)$개 이하이고 이것은 $2^r\beta^r \cdot 4\beta = 2^{r+2}\beta^{r+1}$ 이하이다. 곱하면 진술의 한계이다.

$2^r > r$이므로 $\beta = 2^r$이면 $\beta^2 = 2^r \cdot 2^r > r2^r$이다. 이때 한계를 $X^r$으로 나누면 $\frac{2^{r+2}2^{r(r+1)}}{X} = \frac{2^{r^2+2r+2}}{X}$이다.
:::

## 예시와 반례

:::example[길이 $8$인 머클–헬먼 암호]
$b = (2, 3, 7, 14, 30, 57, 120, 251)$은 초증가이고 합이 $484$입니다. $m = 491$, $w = 41$로 두면 $a = (82, 123, 287, 83, 248, 373, 10, 471)$입니다. $x = (0, 1, 1, 0, 0, 1, 0, 1)$의 암호문은 $123 + 287 + 373 + 471 = 1254$입니다. $41 \cdot 12 = 492$이므로 $w' = 12$이고, $12 \cdot 1254 = 15048$을 $491$로 나눈 나머지는 $318$입니다. 큰 것부터 $318 - 251 = 67$, $67 - 57 = 10$, $10 - 7 = 3$, $3 - 3 = 0$이므로 $x$를 되찾습니다.
:::

:::example[$r = 4$이고 수가 여덟 자리일 때의 LLL]
$a_1 = 23456789$, $a_2 = 45678912$, $a_3 = 10987654$, $a_4 = 61234567$이고 $s = 95679010$이라 합시다. $\beta = 16$으로 $\mathfrak{L}_{\beta}(a, s)$를 만들고 LLL 알고리즘을 쓰면 첫 벡터가 $(1, 0, 1, 1, 0)$입니다. $23456789 + 10987654 + 61234567 = 95679010$이므로 이것이 답입니다. (3)의 비율의 한계는 $r = 4$에서 $\frac{2^{26}}{X}$이므로, $X = 2^{36}$이면 $\frac{1}{1024}$ 이하입니다.
:::

:::counterexample[수가 작아 첫 벡터가 답이 아닌 경우: 위의 길이 $8$인 $a$]
위의 $a$와 $s = 1254$에 $\beta = 256$으로 LLL 알고리즘을 쓰면 첫 벡터는 $(-2, -1, 1, 0, 0, 0, 0, 0, 0)$입니다. $-2 \cdot 82 - 123 + 287 = 0$이라는, 답과 관계없는 짧은 관계가 있기 때문입니다. 수가 $471$ 이하이면 (3)의 비율의 한계 $\frac{2^{82}}{X}$는 $1$보다 커서 아무 말도 하지 않습니다. 이 계산에서는 $(x, 0)$이 기저의 넷째 벡터로 나왔지만, 정리가 보장하는 일은 아닙니다.
:::

## 확인 질문

:::check[$b_i = 2^{i-1}$이면 (1)의 과정은 무엇을 하는가?]
$c$를 이진법으로 적는 것입니다. $c \le 2^r - 1$이면 $c_0 = 0$이고, $x_i$는 $2^{i-1}$의 자리의 숫자입니다. $c \ge 2^r$이면 $c_0 > 0$입니다.
:::

:::check[(2)에서 $m > b_1 + \cdots + b_r$라는 조건이 없으면 무엇이 잘못되는가?]
$w's$를 $m$으로 나눈 나머지는 $\langle b, x \rangle$와 합동일 뿐 같지 않을 수 있습니다. $b = (1, 2)$, $m = 3$, $w = 1$이면 $(0, 0)$과 $(1, 1)$에서 나머지가 모두 $0$이어서 $x$를 되찾을 수 없습니다.
:::
