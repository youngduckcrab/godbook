---
written_by: Claude
status: reviewed
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "5.4절 Maximal lattices, Theorem 5.31, p.71–72 — 문제 '계수를 p 의 지수의 짝홀로 나누기' 와 같은 발상이다. 출처는 격자의 몫 두 개로 옮겨 비등방인 이차형식의 차원이 4 이하임을 보인다"
added: 2026-12-23
---

:::exercise[두 변수 이차형식이 나타내는 종류]
1. $\mathbb{Q}_5$에서 $\mathsf{q}[1, 5]$와 $\mathsf{q}[2, 10]$이 나타내는 수를 $1$, $2$, $5$, $10$ 가운데서 모두 구하여라.
2. $\mathsf{q}[1, 5, -2, -10]$이 $\mathbb{Q}_5$ 위에서 비등방임을 보여라.
3. $\mathbb{Q}_2$에서 $\mathsf{q}[1, 6]$과 $\mathsf{q}[3, 5]$가 나타내는 수를 $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ 가운데서 모두 구하여라.
:::

:::solution
[[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (1)에 의해 $\mathsf{q}[a, b]$가 $e$를 나타내는 것은 정확히 $(e, -ab)_p = (a, b)_p$일 때이다.

**1.** $\mathsf{q}[1, 5]$에서는 $(1, 5)_5 = 1$이므로 $(e, -5)_5 = 1$인 $e$를 찾는다. [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)과 쌍선형성에 의해
$$
\begin{gathered}
(1, -5)_5 = 1, \quad (5, -5)_5 = 1, \\
(2, -5)_5 = \left(\tfrac{2}{5}\right) = -1, \\
(10, -5)_5 = (2, -5)_5\,(5, -5)_5 = -1
\end{gathered}
$$
이다. $(5, -5)_5 = 1$은 [[hilbert-symbol|힐베르트 기호]]의 (2)의 (ii)이다. 따라서 $\mathsf{q}[1, 5]$가 나타내는 것은 $1$과 $5$이다.

$\mathsf{q}[2, 10]$에서는 $(2, 10)_5 = \left(\frac{2}{5}\right) = -1$이고 $-20 = -5 \cdot 2^2$이므로 $(e, -5)_5 = -1$인 $e$를 찾는다. 나타내는 것은 $2$와 $10$이다.

**2.** $2$는 법 $5$의 이차비잉여이므로 $0$이 아닌 $5$진수는 모두 $1$, $2$, $5$, $10$ 가운데 하나에 제곱을 곱한 것이다([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (3)). 나타내는지는 제곱을 곱해도 바뀌지 않으므로, 1번에 의해 $\mathsf{q}[1, 5]$와 $\mathsf{q}[2, 10]$이 함께 나타내는 수는 없다. [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (1)에 의해 $\mathsf{q}[1, 5, -2, -10]$은 비등방이다.

**3.** $\mathsf{q}[1, 6]$에서는 $(1, 6)_2 = 1$이므로 $(e, -6)_2 = 1$인 $e$를 찾는다. $-6 = 10 \cdot \left(-\frac{3}{5}\right)$이고, $5 \cdot 1 \equiv -3 \pmod 8$이므로 $-\frac{3}{5} \equiv 1 \pmod 8$은 $\mathbb{Q}_2$의 제곱이다([[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)). 따라서 $(e, -6)_2 = (e, 10)_2$이고, [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (5)의 표의 $10$의 줄에서 나타내는 것은 $1$, $-1$, $10$, $-10$이다.

$\mathsf{q}[3, 5]$에서는 $-15 \equiv 1 \pmod 8$이 $\mathbb{Q}_2$의 제곱이다. p진수 위의 두 변수 이차형식이 나타내는 값의 (3)의 (i)에 의해 여덟 수를 모두 나타낸다.
:::

:::exercise[x² + 2y² + 7z² 이 놓치는 값]
$q = \mathsf{q}[1, 2, 7]$이라 하자.

1. $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 $q$가 비등방인 것을 모두 구하여라.
2. $-1$, $7$, $-7$, $14$, $21$ 가운데 $q$가 $\mathbb{Q}_7$에서 나타내지 않는 것을 모두 구하여라.
:::

:::solution
대칭행렬의 행렬식은 $d = 14$이고 하세 불변량은 $\mathsf{s}_p(1, 2, 7) = (1, 2)_p(1, 7)_p(2, 7)_p = (2, 7)_p$이다. [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 (1)의 (iii)에 의해 $q$가 $\mathbb{Q}_p$에서 등방인 것은 정확히 $(-1, -14)_p = (2, 7)_p$일 때이다.

**1.** $\mathbb{R}$에서는 계수가 모두 양수이므로 비등방이다.

- $p \ne 2, 7$이면 세 계수가 $\widehat{\mathbb{Z}}_p$의 가역원이므로 등방이다([[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)).
- $p = 7$: $(-1, -14)_7 = \left(\frac{-1}{7}\right) = -1$이고 $(2, 7)_7 = \left(\frac{2}{7}\right) = 1$이다. 서로 다르므로 비등방이다.
- $p = 2$: $-14 = 2 \cdot (-7)$이고 $-7 \equiv 1 \pmod 8$이므로 $(-1, -14)_2 = (-1, 2)_2 = \lambda_8(-1) = 1$이다. $(2, 7)_2 = \lambda_8(7) = 1$이다([[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (3)). 같으므로 등방이다.

따라서 비등방인 것은 $\mathbb{R}$와 $\mathbb{Q}_7$이다.

**2.** $\mathbb{Q}_7$에서 $q$는 비등방이므로 불변량으로 판정하는 p진수 위의 등방의 (3)의 (iii)에 의해 $q$가 $e$를 나타내지 않는 것은 정확히 $-14e$가 $\mathbb{Q}_7$의 제곱일 때이다. [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)로 판정한다. 법 $7$로 $0$이 아닌 제곱은 $1$, $2$, $4$이다.

- $e = -1$: $14 = 7 \cdot 2$에서 $7$의 지수가 홀수이므로 제곱이 아니다.
- $e = 7$: $-98 = 7^2 \cdot (-2)$이고 $-2 \equiv 5$이므로 제곱이 아니다.
- $e = -7$: $98 = 7^2 \cdot 2$이므로 제곱이다.
- $e = 14$: $-196 = 7^2 \cdot (-4)$이고 $-4 \equiv 3$이므로 제곱이 아니다.
- $e = 21$: $-294 = 7^2 \cdot (-6)$이고 $-6 \equiv 1$이므로 제곱이다.

따라서 나타내지 않는 것은 $-7$과 $21$이다.
:::

:::exercise[계수가 1, 3, 7, 21 인 대각형]
$q = \mathsf{q}[1, 3, 7, 21]$이라 하자.

1. $K$가 $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$일 때 $\mathsf{s}_K(q) = (3, 7)_K\,(21, -1)_K$임을 보여라.
2. $\mathsf{s}_{\mathbb{R}}(q)$와 모든 소수 $p$에서의 $\mathsf{s}_p(q)$를 구하고 곱 공식과 맞는지 확인하여라.
3. $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 $q$가 비등방인 것을 모두 구하여라.
:::

:::solution
**1.** $(1, x)_K = 1$이므로 $\mathsf{s}_K(q) = (3, 7)_K(3, 21)_K(7, 21)_K$이다. [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)에 의해 뒤의 두 인수의 곱은 $(21, 21)_K$이고, [[hilbert-symbol|힐베르트 기호]]의 (6)에 의해 $(21, -1)_K$와 같다.

**2.** $\mathbb{R}$에서는 $1$이다. $p$가 $2$, $3$, $7$이 아니면 계수에서 $p$의 지수가 모두 $0$이므로 $\mathsf{s}_p(q) = 1$이다([[hasse-invariant|이차형식의 하세 불변량]]의 (5)의 (ii)).

- $p = 2$: $3 \equiv 7 \equiv 3 \pmod 4$이므로 $(3, 7)_2 = -1$이고, $21 \equiv 1 \pmod 4$이므로 $(21, -1)_2 = 1$이다. $\mathsf{s}_2(q) = -1$이다.
- $p = 3$: $(3, 7)_3 = \left(\frac{7}{3}\right) = 1$이고 $(21, -1)_3 = \left(\frac{-1}{3}\right) = -1$이다. $\mathsf{s}_3(q) = -1$이다.
- $p = 7$: 법 $7$로 $0$이 아닌 제곱은 $1$, $2$, $4$이므로 $(3, 7)_7 = \left(\frac{3}{7}\right) = -1$이고 $(21, -1)_7 = \left(\frac{-1}{7}\right) = -1$이다. $\mathsf{s}_7(q) = 1$이다.

값이 $-1$인 소수는 $2$와 $3$이고 $\mathsf{s}_{\mathbb{R}}(q) \cdot (-1)(-1) = 1$이므로 이차형식의 하세 불변량의 (5)의 (iii)과 맞는다.

**3.** $\mathbb{R}$에서는 계수가 모두 양수이므로 비등방이다. 행렬식은 $1 \cdot 3 \cdot 7 \cdot 21 = 21^2$이므로 모든 $\mathbb{Q}_p$에서 제곱이다. [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 (1)의 (iv)에 의해, $\mathbb{Q}_2$에서 비등방인 것은 정확히 $\mathsf{s}_2(q) = 1$일 때이고, 홀수인 $p$에 대한 $\mathbb{Q}_p$에서 비등방인 것은 정확히 $\mathsf{s}_p(q) = -1$일 때이다. 2번의 값에서 홀수인 $p$ 가운데 $\mathsf{s}_p(q) = -1$인 것은 $3$뿐이고 $\mathsf{s}_2(q) = -1$이다. 따라서 비등방인 것은 $\mathbb{R}$와 $\mathbb{Q}_3$이다.
:::

:::exercise[스칼라배와 하세 불변량]
$K$가 $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$라 하고, $q = \mathsf{q}[a_1, \dots, a_n]$($n \ge 1$, $a_i \in K^{\times}$), $d = a_1 \cdots a_n$, $c \in K^{\times}$라 하자.

1. $N = n(n - 1)/2$라 할 때
   $$
   \begin{aligned}
   &\mathsf{s}_K(cq) \\
   &\quad = \mathsf{s}_K(q)\,(c, -1)_K^{N}\,(c, d)_K^{n - 1}
   \end{aligned}
   $$
   임을 보여라.
2. $K = \mathbb{Q}_p$이고 $n = 2k$가 짝수라 하자. $q$와 $cq$가 동치인 것은 정확히 $(c, (-1)^kd)_p = 1$일 때임을 보여라.
3. $c \in \{1, -1, 3, -3\}$ 가운데 $\mathsf{q}[1, 3]$과 $\mathsf{q}[c, 3c]$가 $\mathbb{Q}_3$ 위에서 동치인 것을 모두 구하여라.
4. $n = 4$이고 $d$가 제곱이면 $\mathbb{Q}_p$에서는 모든 $c$에 대하여 $q$와 $cq$가 동치임을 보여라. $\mathbb{R}$에서도 그런가?
:::

:::solution
**1.** $cq = \mathsf{q}[ca_1, \dots, ca_n]$이다. $i < j$일 때 [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)과 $(c, c)_K = (c, -1)_K$([[hilbert-symbol|힐베르트 기호]]의 (6))에 의해
$$
\begin{aligned}
&(ca_i, ca_j)_K \\
&= (c, -1)_K\,(c, a_i)_K\,(c, a_j)_K \\
&\quad \cdot (a_i, a_j)_K
\end{aligned}
$$
이다. 이것을 $i < j$인 모든 짝에 대하여 곱한다. 짝은 $N$개이고, 번호 $i$ 하나는 $n - 1$개의 짝에 들어 있다. 따라서 $(c, a_i)_K$는 $n - 1$번 나오고, 이것을 모든 $i$에 대하여 곱하면 $(c, d)_K^{n - 1}$이다. 이로써 등식을 얻는다. $n = 1$이면 양변이 모두 $1$이다.

**2.** $cq$의 행렬식은 $c^{2k}d$이고 $d$와 제곱을 곱하는 차이뿐이다. 차원도 같으므로 [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)에 의해 $q$와 $cq$가 동치인 것은 정확히 $\mathsf{s}_p(cq) = \mathsf{s}_p(q)$일 때이다. $n = 2k$이면 $N = k(2k - 1)$이고, $2k - 1$은 홀수이므로 1번에 의해 두 불변량의 비는 $(c, -1)_p^{k}\,(c, d)_p = (c, (-1)^kd)_p$이다.

**3.** $k = 1$, $d = 3$이므로 $(c, -3)_3 = 1$인 $c$를 찾는다. $(1, -3)_3 = 1$이고 $(3, -3)_3 = 1$이다(힐베르트 기호의 (2)). $(-1, -3)_3 = \left(\frac{-1}{3}\right) = -1$이고 $(-3, -3)_3 = (-3, -1)_3 = -1$이다. 따라서 $c = 1$과 $c = 3$이다.

**4.** $k = 2$이고 $(-1)^2d = d$가 제곱이므로 모든 $c$에서 $(c, d)_p = 1$이다. 2번에 의해 $q$와 $cq$는 동치이다.

$\mathbb{R}$에서는 그렇지 않다. $\mathsf{q}[1, 1, 1, 1]$은 $d = 1$이 제곱이지만, $-1$을 곱한 $\mathsf{q}[-1, -1, -1, -1]$과 양의 관성지수가 $4$와 $0$으로 다르므로 동치가 아니다([[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (3)). 1번에 의해 두 형식의 하세 불변량은 같고 행렬식도 $1$로 같다. 2번의 증명에서 쓴 분류가 $\mathbb{R}$에서는 성립하지 않는 것이다.
:::

:::exercise[비등방인 네 변수 이차형식에서 한 벡터를 떼어 내기]
$p$를 소수, $q$를 $\mathbb{Q}_p$ 위의 $4$차원 벡터공간 $V$ 위의 비등방인 이차형식이라 하자. $v \in V$, $v \ne 0_V$이고 $e = q(v)$라 하자. $q$를 $\operatorname{Orth}_q(\operatorname{span}(v))$로 제한한 이차형식을 $r$이라 하자.

1. $e \ne 0$이고, $r$은 $3$차원의 비등방인 이차형식이며 $-e$를 나타내지 않음을 보여라.
2. $f \in \mathbb{Q}_p^{\times}$에 대하여, $r$이 $f$를 나타내지 않는 것은 정확히 $f = -es^2$인 $s \in \mathbb{Q}_p^{\times}$가 있을 때임을 보여라.
3. $1$, $-1$, $3$, $-3$ 가운데 $\mathsf{q}[1, 3, 7]$이 $\mathbb{Q}_3$에서 나타내는 것을 모두 구하여라. 문제 '계수가 1, 3, 7, 21 인 대각형'의 결과를 써도 된다.
:::

:::solution
**1.** $q$가 비등방이고 $v \ne 0_V$이므로 $e \ne 0$이다. [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 (5)에 의해 $\operatorname{Orth}_q(\operatorname{span}(v))$는 $3$차원이다. $r$은 $q$를 부분공간으로 제한한 것이므로 비등방이다([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (3)의 (i)). $r$이 $-e$를 나타낸다면 $q(u) = -e$이고 $q$에 관하여 $v$와 직교하는 $u$가 있다. 그러면 같은 쪼개기 항목의 (3)에 의해 $q(v + u) = e - e = 0$이고 $v + u \ne 0_V$이다($u = -v$이면 $q(u) = e$이고 $e \ne -e$이다). $q$가 비등방이라는 것과 어긋난다.

**2.** $f = -es^2$이면 $r$은 $f$를 나타내지 않는다. 나타낸다면 등방인 이차형식과 나타내는 값의 (2)에 의해 $-e$도 나타내기 때문이다.

거꾸로 $r$이 $f$를 나타내지 않는다고 하자. $r$은 비등방이므로 비퇴화이고(같은 항목의 (4)), $a, b, c \in \mathbb{Q}_p^{\times}$가 있어 $\mathsf{q}[a, b, c]$와 동치이다. [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (2)의 (i)에 의해, $r$이 나타내지 않는 $\mathbb{Q}_p^{\times}$의 원소는 모두 $-abc$에 제곱을 곱한 것이다. $f$도 그렇고, 1번에 의해 $-e$도 그렇다. 따라서 $f$와 $-e$의 비는 제곱이다.

**3.** $q = \mathsf{q}[1, 3, 7, 21]$은 $\mathbb{Q}_3$에서 비등방이다. $v = e_4$로 잡으면 $e = 21$이고, [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)의 (i)에 의해 $\operatorname{Orth}_q(\operatorname{span}(e_4))$는 넷째 성분이 $0$인 벡터 전체이므로 $r$은 $\mathsf{q}[1, 3, 7]$과 동치이다. 2번에 의해 $\mathsf{q}[1, 3, 7]$이 나타내지 않는 것은 $-21$에 제곱을 곱한 것뿐이다. $-21 = -3 \cdot 7$이고 $7 \equiv 1 \pmod 3$은 $\mathbb{Q}_3$의 제곱이므로([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)) $-21$은 $-3$과 같은 종류이다. $-1$은 법 $3$의 이차비잉여이므로 $1$, $-1$, $3$, $-3$은 어느 둘의 비도 제곱이 아니다(같은 항목의 (3)). 따라서 나타내는 것은 $1$, $-1$, $3$이다.
:::

:::exercise[행렬식이 같은 세 이차형식 가리기]
1. $\mathsf{q}[1, 1, 3]$, $\mathsf{q}[2, 2, 3]$, $\mathsf{q}[1, 2, 6]$ 가운데 $\mathbb{Q}_3$ 위에서 동치인 두 이차형식을 모두 찾아라.
2. $\mathsf{q}[1, 1, 5]$, $\mathsf{q}[3, 3, 5]$, $\mathsf{q}[2, 3, 30]$ 가운데 $\mathbb{Q}_2$ 위에서 동치인 두 이차형식을 모두 찾고, 셋이 저마다 $\mathbb{Q}_2$ 위에서 등방인지 정하여라.
3. 1번의 세 이차형식 가운데 어떤 둘이 $\mathbb{Q}$ 위에서 동치가 아닌지 말하여라. 1번만으로 알 수 있는 것만 답하면 된다.
:::

:::solution
**1.** 행렬식은 차례로 $3$, $12$, $12$이고 서로의 비는 제곱이다. [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)에 의해 하세 불변량이 같은 것끼리 동치이다.
$$
\begin{aligned}
\mathsf{s}_3(1, 1, 3) &= 1, \\
\mathsf{s}_3(2, 2, 3) &= (2, 2)_3\,(2, 3)_3^2 = 1, \\
\mathsf{s}_3(1, 2, 6) &= (2, 6)_3 = \left(\tfrac{2}{3}\right) = -1
\end{aligned}
$$
이다. 따라서 $\mathsf{q}[1, 1, 3]$과 $\mathsf{q}[2, 2, 3]$은 동치이고, $\mathsf{q}[1, 2, 6]$은 둘 중 어느 것과도 동치가 아니다.

**2.** 행렬식은 $5$, $45 = 5 \cdot 3^2$, $180 = 5 \cdot 6^2$이고 서로의 비는 제곱이다. 하세 불변량은 다음과 같다. [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)–(4)를 쓴다.

- $\mathsf{s}_2(1, 1, 5) = 1$이다.
- $\mathsf{s}_2(3, 3, 5) = (3, 3)_2\,(3, 5)_2^2 = (3, 3)_2 = -1$이다.
- $\mathsf{s}_2(2, 3, 30) = (2, 3)_2\,(6, 30)_2$이다([[hasse-invariant|이차형식의 하세 불변량]]의 (1)의 (i)). $(2, 3)_2 = \lambda_8(3) = -1$이다. $6 = 2 \cdot 3$, $30 = 2 \cdot 15$이므로 $(6, 30)_2 = (3, 15)_2\,\lambda_8(3)\,\lambda_8(15) = (-1)(-1) \cdot 1 = 1$이다. 따라서 $-1$이다.

그래서 $\mathsf{q}[3, 3, 5]$와 $\mathsf{q}[2, 3, 30]$만 동치이다.

등방인 것은 정확히 하세 불변량이 $(-1, -5)_2$와 같을 때이다([[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 (1)의 (iii)). $-1 \equiv -5 \equiv 3 \pmod 4$이므로 $(-1, -5)_2 = -1$이다. 따라서 $\mathsf{q}[1, 1, 5]$는 비등방이고 나머지 둘은 등방이다.

**3.** $\mathbb{Q}$ 위에서 동치이면 $\mathbb{Q}_3$으로 옮긴 것도 동치이다([[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (4)). 따라서 $\mathsf{q}[1, 2, 6]$은 $\mathsf{q}[1, 1, 3]$과도 $\mathsf{q}[2, 2, 3]$과도 $\mathbb{Q}$ 위에서 동치가 아니다. $\mathsf{q}[1, 1, 3]$과 $\mathsf{q}[2, 2, 3]$에 대해서는 $\mathbb{Q}_3$에서 동치라는 것만으로 결론이 나지 않는다. 실제로는 $\mathsf{q}[1, 1]$과 $\mathsf{q}[2, 2]$가 동치이므로([[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (2)에 $a = b = 1$을 넣는다) 이 둘은 $\mathbb{Q}$ 위에서 동치이다.
:::

:::exercise[계수를 p 의 지수의 짝홀로 나누기]
$p$를 홀수인 소수, $u_1, \dots, u_r$, $v_1, \dots, v_s$($r, s \ge 1$)를 $\widehat{\mathbb{Z}}_p$의 가역원이라 하고
$$
q = \mathsf{q}[u_1, \dots, u_r, pv_1, \dots, pv_s]
$$
를 $\mathbb{Q}_p$ 위의 이차형식으로 보자. $\bar{u}_i = \operatorname{red}_1(u_i)$, $\bar{v}_j = \operatorname{red}_1(v_j)$로 쓰고, $\mathbb{Z}_p$ 위의 두 이차형식 $g = \mathsf{q}[\bar{u}_1, \dots, \bar{u}_r]$, $h = \mathsf{q}[\bar{v}_1, \dots, \bar{v}_s]$를 생각하자.

1. $g$와 $h$가 모두 비등방이면 $q$가 비등방임을 보여라.
2. $g$나 $h$가 등방이면 $q$가 등방임을 보여라.
3. $\mathbb{Q}_5$ 위에서 $\mathsf{q}[1, 2, 5, 10]$과 $\mathsf{q}[1, 1, 5, 10]$이 등방인지 정하여라.
:::

:::solution
**1.** $q$가 등방이라 하고 모순을 보인다. $0$이 아닌 $\mathbb{Q}_p^{r+s}$의 벡터 $(x_1, \dots, x_r, y_1, \dots, y_s)$에서 $q$의 값이 $0$이라 하자. $0$이 아닌 성분에서 $p$의 지수 가운데 가장 작은 것을 $k$라 하고 모든 성분에 $p^{-k}$을 곱한다. 값은 여전히 $0$이고, 이제 모든 성분은 $\widehat{\mathbb{Z}}_p$의 원소이며 그 가운데 가역원이 있다([[p-adic-integers|p진 정수환]]의 (2)의 (ii)). 곧
$$
\begin{aligned}
&u_1x_1^2 + \cdots + u_rx_r^2 \\
&\quad + p(v_1y_1^2 + \cdots + v_sy_s^2) = 0
\end{aligned}
$$
이다.

p진 정수환의 (5)의 (ii)에 의해 $\operatorname{red}_1$은 환 준동형이고 핵은 $p\widehat{\mathbb{Z}}_p$이다. 위의 등식에 $\operatorname{red}_1$을 쓰면 $g(\operatorname{red}_1(x_1), \dots, \operatorname{red}_1(x_r)) = 0$이다. $g$가 비등방이므로 모든 $i$에서 $\operatorname{red}_1(x_i) = 0$이고, $x_i = px_i'$인 $x_i' \in \widehat{\mathbb{Z}}_p$가 있다. 이것을 넣고 양변을 $p$로 나누면
$$
\begin{aligned}
&p(u_1x_1'^2 + \cdots + u_rx_r'^2) \\
&\quad + v_1y_1^2 + \cdots + v_sy_s^2 = 0
\end{aligned}
$$
이다. 다시 $\operatorname{red}_1$을 쓰면 $h$가 비등방이므로 모든 $j$에서 $\operatorname{red}_1(y_j) = 0$이다. 그러면 모든 성분이 $p\widehat{\mathbb{Z}}_p$에 들어 가역원이 없다. 모순이다.

**2.** $g$가 등방이라 하자. $\bar{u}_1 \ne 0$이므로 $r = 1$이면 $g$는 비등방이다. 따라서 $r \ge 2$이다.

- $r \ge 3$이면 $u_1$, $u_2$, $u_3$이 가역원이므로 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 $\mathsf{q}[u_1, u_2, u_3]$은 등방이다.
- $r = 2$이면 $-\bar{u}_1\bar{u}_2$는 $\mathbb{Z}_p$의 제곱인 원소이다([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (5)의 (iii)). 곧 $\lambda_p(-u_1u_2) = 1$이므로 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (1)의 (ii)에 의해 $-u_1u_2$는 $\mathbb{Q}_p$의 제곱이고, 다시 같은 (iii)에 의해 $\mathsf{q}[u_1, u_2]$는 등방이다.

어느 경우나 등방인 이차형식과 나타내는 값의 (3)의 (ii)에 의해 $q$는 등방이다. $h$가 등방이면 같은 논법으로 $\mathsf{q}[v_1, \dots, v_s]$가 등방이고, $p$를 곱한 $\mathsf{q}[pv_1, \dots, pv_s]$도 등방이므로(같은 항목의 (1)의 (iii)) $q$는 등방이다.

**3.** $\mathbb{Z}_5$에서 $0$이 아닌 제곱은 $1$, $4$이다. $\mathsf{q}[1, 2, 5, 10]$에서는 $g$와 $h$가 모두 $\mathsf{q}[1, 2]$이고, $-2 = 3$은 제곱이 아니므로 둘 다 비등방이다. 1번에 의해 비등방이다. $\mathsf{q}[1, 1, 5, 10]$에서는 $g = \mathsf{q}[1, 1]$이고 $-1 = 4 = 2^2$이므로 등방이다. 2번에 의해 등방이다.
:::
