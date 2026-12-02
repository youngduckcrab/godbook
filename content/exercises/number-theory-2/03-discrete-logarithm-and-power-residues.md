---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "3.2.1절 The Discrete Log Problem, Problem 3.2.2 (p.53) — 문제 '법 9에서 4의 거듭제곱'의 2, 3과 같은 물음(유한군의 원소 b 와 a 가 주어질 때 bⁿ = a 인 지수 n 을 찾는다. 출처의 b 는 생성원이 아니어도 되고, 이 문제의 밑 4 도 원시근이 아니다)"
added: 2026-12-01
---

:::exercise[법 9에서 4의 거듭제곱]
1. $2$가 법 $9$의 원시근임을 보이고, $1$ 이상 $8$ 이하이고 $9$와 서로소인 정수 $x$마다 $\log_2 x$를 구하라.
2. $0$ 이상인 정수 $y$ 가운데 $4^y \equiv 7 \pmod 9$인 것을 모두 구하라.
3. $4^y \equiv 2 \pmod 9$인 $0$ 이상의 정수 $y$는 없음을 보여라.
:::

:::solution
이산로그 $\log_2$와 $[k]_{\varphi(n)}$은 [[discrete-logarithm|이산로그]]의 것이다. 합동은 모두 법 $9$이다.

**1.** $3$의 양의 약수는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 3$이고 $3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$이어서, $3$은 소수이다. $9 = 3^2$이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(9) = 3 \cdot 2 = 6$이고, 그 (1)에 의해 정수 $x$가 $9$와 서로소인 것은 정확히 $3 \nmid x$일 때이다. $1$ 이상 $8$ 이하에서 $3$의 배수는 $3$과 $6$뿐이므로 그런 $x$는 $1, 2, 4, 5, 7, 8$이다.

[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)과 [[congruence-arithmetic|합동의 계산]]의 (2)로 앞의 나머지에 $2$를 곱해 가면($16 = 9 + 7$, $14 = 9 + 5$, $10 = 9 + 1$) $k = 0, 1, \dots, 6$에서
$$
\begin{aligned}
&2^0 = 1,\ 2^1 = 2,\ 2^2 = 4,\ 2^3 = 8, \\
&2^4 \equiv 7,\ 2^5 \equiv 5,\ 2^6 \equiv 1
\end{aligned}
$$
이다. $2, 4, 8, 7, 5$는 $0$ 이상 $8$ 이하이고 $1$이 아니므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $2^1, \dots, 2^5$는 $1$과 합동이 아니다. $3 \nmid 2$이므로 $\gcd(2, 9) = 1$이고, [[order-modulo-n|법 n에서의 위수]]의 (1)의 거꾸로 문장에 의해 $\operatorname{ord}_9(2) = 6 = \varphi(9)$이다. 따라서 $2$는 [[primitive-root-modulo-n|법 n의 원시근]]이다.

이산로그의 (1)에 의해 $0$ 이상인 $k$에 대하여 $\log_2 x = [k]_6$인 것은 정확히 $2^k \equiv x$일 때이므로, 위의 표에서
$$
\begin{aligned}
&\log_2 1 = [0]_6,\ \log_2 2 = [1]_6, \\
&\log_2 4 = [2]_6,\ \log_2 8 = [3]_6, \\
&\log_2 7 = [4]_6,\ \log_2 5 = [5]_6
\end{aligned}
$$
이다.

**2.** $3 \nmid 4$이므로 $\gcd(4, 9) = 1$이다. $0$ 이상인 정수 $y$에 대하여 이산로그의 (3)의 (iii)과 1에 의해 $\gcd(4^y, 9) = 1$이고 $\log_2(4^y) = y \cdot [2]_6 = [2y]_6$이다. 이산로그의 (3)의 (iv)에 의해 $4^y \equiv 7$인 것은 정확히 $\log_2(4^y) = \log_2 7$일 때, 곧 $\log_2 7 = [2y]_6$일 때이다. 1에서 $\log_2 7 = [4]_6$이고 $0 \le 4 \le 5$이므로 이산로그의 (2)를 $j = 2y$에 쓰면 이것은 정확히 $2y \equiv 4 \pmod 6$일 때이다.

[[linear-congruence-solution-count|일차 합동식의 해의 개수]]를 $a = 2$, $n = 6$, $b = 4$에 쓴다. $2 \mid 6$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)에 의해 $d = \gcd(2, 6) = 2$이고, $6 = 2 \cdot 3$, $2 = 2 \cdot 1$, $4 = 2 \cdot 2$이므로 $n' = 3$, $a' = 1$, $b' = 2$이다. 그 (2)에 의해 $2y \equiv 4 \pmod 6$인 것은 정확히 $y \equiv 2 \pmod 3$일 때이다. 따라서 $4^y \equiv 7 \pmod 9$인 $0$ 이상의 정수 $y$는 정확히 $3$으로 나눈 나머지가 $2$인 것, 곧 $y = 2, 5, 8, \dots$이다. 실제로 $4^2 = 16 = 9 + 7$이다.

**3.** 2와 같은 방법으로, $0$ 이상인 정수 $y$에 대하여 $4^y \equiv 2$인 것은 정확히 $\log_2 2 = [2y]_6$일 때이고, $\log_2 2 = [1]_6$이므로 이산로그의 (2)에 의해 정확히 $2y \equiv 1 \pmod 6$일 때이다. $d = \gcd(2, 6) = 2$이고, $2 \mid 1$이라면 $2$가 $1$의 양의 약수여서 소수의 진술에 의해 $2 \le 1$일 텐데 그렇지 않으므로 $2 \nmid 1$이다. 일차 합동식의 해의 개수의 (1)에 의해 $2y \equiv 1 \pmod 6$인 정수 $y$는 없고, 따라서 $4^y \equiv 2 \pmod 9$인 $0$ 이상의 정수 $y$도 없다.
:::

:::exercise[해가 하나뿐인 일차 합동식]
$n$이 자연수이고 $a$가 정수이며, $d = \gcd(a, n)$, $n = d \cdot n'$이라 하자. 정수 $b$마다
$$
\begin{aligned}
S_b = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
&\text{이고 } ax \equiv b \pmod n\}
\end{aligned}
$$
로 둔다.

1. 정수 $b$에 대하여 $S_b$가 원소를 하나만 갖는 것은 정확히 $d = 1$일 때임을 보여라.
2. $0 \le b \le n - 1$인 정수 $b$ 가운데 $ax \equiv b \pmod n$인 정수 $x$가 있는 것은 정확히 $n'$개임을 보여라.
:::

:::solution
$d$, $n'$은 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 진술에서처럼 정해지고, $d$와 $n'$은 자연수이다. 원소의 개수 $|S|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

**1.** $d = 1$이면 일차 합동식의 해의 개수의 (5)에 의해 $|S_b| = 1$이다. 거꾸로 $|S_b| = 1$이면 $S_b \ne \emptyset$이므로, 그 (1)의 대우에 의해 $d \mid b$이다. 그러면 그 (4)에 의해 $|S_b| = d$이고, 원소의 개수의 1에 의해 $d = 1$이다.

**2.** [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]에 의해 $ax \equiv b \pmod n$인 정수 $x$가 있는 것은 정확히 $d \mid b$일 때이다. 그래서
$$
\begin{aligned}
B = \{&b \in \mathbb{Z} : 0 \le b \le n - 1 \\
&\text{이고 } d \mid b\}
\end{aligned}
$$
가 원소를 $n'$개 가짐을 보이면 된다. 각 $j \in \{1, \dots, n'\}$에 정수 $(j - 1)d$를 대응시키는 함수 $f$를 본다.

*$f$의 값은 $B$에 있다.* $0 \le j - 1 \le n' - 1$이고 $d > 0$이므로 [[prime-number|소수]]의 (Z3)에 의해 $0 \le (j - 1)d \le (n' - 1)d = n - d \le n - 1$이고, $d \mid (j - 1)d$이다.

*단사.* $(j - 1)d = (j' - 1)d$이면 $d \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $j = j'$이다.

*전사.* $b \in B$이면 $b = dc$인 정수 $c$가 있다. $c \le -1$이면 (Z3)에 의해 $dc \le -d < 0$이고, $c \ge n'$이면 $dc \ge dn' = n > n - 1$이므로, 둘 다 $0 \le b \le n - 1$과 어긋난다. 따라서 $0 \le c \le n' - 1$이고, $j = c + 1 \in \{1, \dots, n'\}$에서 $f(j) = b$이다.

$f : \{1, \dots, n'\} \to B$는 [[injective-surjective-bijective|전단사]]이므로 [[finite-set|유한집합]]의 정의에 의해 $B$는 원소를 $n'$개 갖는다.
:::

:::exercise[역수와 −x의 이산로그]
$n$이 자연수이고 $g$가 법 $n$의 원시근이며, $x$가 $\gcd(x, n) = 1$인 정수이고 $\log_g x = [k]_{\varphi(n)}$, $0 \le k \le \varphi(n) - 1$이라 하자.

1. $xx' \equiv 1 \pmod n$인 정수 $x'$에 대하여 $\log_g x' = [\varphi(n) - k]_{\varphi(n)}$임을 보여라.
2. $n \ge 3$이고 $\varphi(n) = 2h$인 자연수 $h$가 있으면 $\log_g(-x) = [k + h]_{\varphi(n)}$임을 보여라.
3. 법 $9$, 밑 $2$, $x = 2$에서 1과 2를 문제 1의 표로 확인하라.
:::

:::solution
$\log_g$와 $[t]_{\varphi(n)}$은 [[discrete-logarithm|이산로그]]의 것이고, $\mathbb{Z}_{\varphi(n)}$의 덧셈은 [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $[s]_{\varphi(n)} + [t]_{\varphi(n)} = [s + t]_{\varphi(n)}$이다. 합동은 따로 적지 않으면 법 $n$이다.

**1.** $xx' - 1 = nq$이면 $1 = x' x - nq$이므로 $x'$과 $n$의 양의 공약수는 $1$을 나누어 [[prime-number|소수]]의 진술에 의해 $1$ 이하이고, $\gcd(x', n) = 1$이다. $\mathbb{Z}_{\varphi(n)}$의 원소 $\log_g x'$을 $[s]_{\varphi(n)}$으로 쓰자. 이산로그의 (3)의 (ii), (iv), (i)에 의해
$$
\begin{aligned}
[k + s]_{\varphi(n)} &= \log_g x + \log_g x' \\
&= \log_g(xx') \\
&= \log_g 1 = [0]_{\varphi(n)}
\end{aligned}
$$
이다. [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]의 1에 의해 $k + s \equiv 0 \pmod{\varphi(n)}$이고, $(\varphi(n) - k) - s = \varphi(n) - (k + s)$는 $\varphi(n)$의 배수이므로 $s \equiv \varphi(n) - k \pmod{\varphi(n)}$이다. 두 동치류가 같을 조건의 2에 의해 $\log_g x' = [\varphi(n) - k]_{\varphi(n)}$이다.

**2.** [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (5)에 의해 $\gcd(-1, n) = 1$이고, 이산로그의 (4)에 의해 $\log_g(-1) = [h]_{\varphi(n)}$이다. $-x = (-1) \cdot x$이므로 이산로그의 (3)의 (ii)에 의해
$$
\begin{aligned}
\log_g(-x) &= \log_g(-1) + \log_g x \\
&= [h + k]_{\varphi(n)}
\end{aligned}
$$
이다.

**3.** 문제 1에서 $2$는 법 $9$의 원시근이고 $\varphi(9) = 6 = 2 \cdot 3$이며, $\log_2 2 = [1]_6$이므로 $k = 1$, $h = 3$이다. $2 \cdot 5 = 10 = 9 + 1$이므로 $x' = 5$로 잡을 수 있고, 1은 $\log_2 5 = [5]_6$이라고 말한다. 문제 1의 표에서 $\log_2 5 = [5]_6$이다. $-2 - 7 = -9$이므로 $-2 \equiv 7 \pmod 9$이고, 2는 $\log_2(-2) = [4]_6$이라고 말한다. 이산로그의 (3)의 (iv)에 의해 $\log_2(-2) = \log_2 7$이고, 문제 1의 표에서 $\log_2 7 = [4]_6$이다.
:::

:::exercise[밑을 바꾸는 이산로그]
$n$이 자연수이고 $g$, $g'$이 법 $n$의 원시근이며 $x$가 $\gcd(x, n) = 1$인 정수라 하자. $0$ 이상인 정수 $u$, $s$가 $\log_g g' = [u]_{\varphi(n)}$, $\log_{g'} x = [s]_{\varphi(n)}$을 만족한다고 하자.

1. $\log_g x = [us]_{\varphi(n)}$임을 보여라.
2. $\gcd(u, \varphi(n)) = 1$임을 보여라.
3. $5$가 법 $9$의 원시근임을 보이고, 1을 써서 $\log_5 7$을 구하라.
:::

:::solution
$\log_g$와 $[t]_{\varphi(n)}$은 [[discrete-logarithm|이산로그]]의 것이고, 합동은 따로 적지 않으면 법 $n$이다.

**1.** 이산로그의 (1)에 의해 $g^u \equiv g'$이고 $g'^s \equiv x$이다. $s \ge 1$이면 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $(g^u)^s \equiv g'^s$이고, $s = 0$이면 두 쪽 모두 $1$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 $0$제곱의 정의). 같은 항목의 (1)의 (iii)에 의해 $g^{us} = (g^u)^s$이므로 $g^{us} \equiv g'^s \equiv x$이다. $us \ge 0$이므로 이산로그의 (1)에 의해 $\log_g x = [us]_{\varphi(n)}$이다.

**2.** $g' \equiv g^u$이고 $g'$이 원시근이므로 [[primitive-root-modulo-n|법 n의 원시근]]의 (4)에 의해 $g^u$도 원시근이다. [[number-of-primitive-roots|원시근의 개수]]의 (2)에 의해 $\gcd(u, \varphi(n)) = 1$이다.

**3.** 문제 1에서 $2$는 법 $9$의 원시근이고 $\varphi(9) = 6$, $2^5 \equiv 5 \pmod 9$이다. $5$와 $6$의 양의 공약수는 $6 - 5 = 1$을 나누므로 $1$뿐이어서 $\gcd(5, 6) = 1$이고, 원시근의 개수의 (2)에 의해 $2^5$는 원시근이며, 법 n의 원시근의 (4)에 의해 $5$도 원시근이다. 이산로그의 (1)에 의해 $\log_2 5 = [5]_6$이므로 $u = 5$이다.

이산로그의 (2)에 의해 $\log_5 7 = [s]_6$이고 $0 \le s \le 5$인 정수 $s$가 하나 있다. 1에 의해 $\log_2 7 = [5s]_6$이고, 문제 1에서 $\log_2 7 = [4]_6$이므로 이산로그의 (2)에 의해 $5s \equiv 4 \pmod 6$이다. $5 \cdot 2 - 4 = 6$이므로 $s = 2$가 이 합동식을 만족하고, $\gcd(5, 6) = 1$이므로 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 (5)에 의해 해는 모두 법 $6$으로 합동이다. 그래서 $s \equiv 2 \pmod 6$이고, $s$와 $2$가 둘 다 $0$ 이상 $5$ 이하이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $s = 2$이다. 따라서 $\log_5 7 = [2]_6$이다. 실제로 $5^2 = 25 = 2 \cdot 9 + 7$이다.
:::

:::exercise[원시근이 있는 법에서 두 수의 곱]
$n \ge 3$인 정수이고 $g$가 법 $n$의 원시근이라 하자. $a$, $b$가 $\gcd(a, n) = 1$, $\gcd(b, n) = 1$인 정수이고, "법 $n$의 $2$제곱 잉여"는 [[power-residue-criterion|거듭제곱 잉여 판정법]]의 $k$제곱 잉여를 $k = 2$에 쓴 것이다. 다음을 보여라.

1. $a$와 $b$가 둘 다 법 $n$의 $2$제곱 잉여이면 $ab$도 그렇다.
2. $a$와 $b$ 가운데 정확히 하나가 법 $n$의 $2$제곱 잉여이면 $ab$는 그렇지 않다.
3. $a$와 $b$가 둘 다 법 $n$의 $2$제곱 잉여가 아니면 $ab$는 법 $n$의 $2$제곱 잉여이다.
:::

:::solution
[[coprime-to-modulus|법과 서로소인 수의 성질]]의 (2)에 의해 $\gcd(ab, n) = 1$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (5)에 의해 $\varphi(n) = 2h$인 자연수 $h$가 있고, $2 \mid \varphi(n)$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (1)에 의해 판정법의 $d = \gcd(2, \varphi(n))$는 $2$이다.

[[discrete-logarithm|이산로그]]의 (2)의 대표 정수, 곧 $0 \le t \le \varphi(n) - 1$이고 $g^t$가 그 수와 법 $n$으로 합동인 정수를 $a$, $b$, $ab$에 대하여 $t_a$, $t_b$, $t_{ab}$로 쓴다. 판정법의 (1)의 (i)과 (ii)가 동치이므로, 이 세 수가 각각 법 $n$의 $2$제곱 잉여인 것은 정확히 $t_a$, $t_b$, $t_{ab}$가 짝수일 때이다.

이산로그의 (3)의 (ii)와 [[integers-modulo-n|법 n의 정수]]의 (2)에 의해
$$
\begin{aligned}
\log_g(ab) &= [t_a]_{\varphi(n)} + [t_b]_{\varphi(n)} \\
&= [t_a + t_b]_{\varphi(n)}
\end{aligned}
$$
이고, $t_a + t_b \ge 0$이므로 이산로그의 (2)에 의해 $t_a + t_b \equiv t_{ab} \pmod{\varphi(n)}$이다. 곧 $t_a + t_b - t_{ab} = 2hq$인 정수 $q$가 있고 $t_{ab} = (t_a + t_b) - 2(hq)$이다. 그래서 $t_a + t_b$가 짝수이면 $t_{ab}$도 짝수이고, $t_a + t_b$가 홀수이면 $t_{ab}$도 홀수이다($t_a + t_b = 2c + 1$이면 $t_{ab} = 2(c - hq) + 1$).

$t_a = 2u + \alpha$, $t_b = 2v + \beta$($\alpha, \beta \in \{0, 1\}$)로 쓰면 $t_a + t_b = 2(u + v) + \alpha + \beta$이다. 둘 다 짝수($\alpha = \beta = 0$)이거나 둘 다 홀수($\alpha = \beta = 1$, $t_a + t_b = 2(u + v + 1)$)이면 $t_a + t_b$는 짝수이고, 정확히 하나가 짝수이면($\alpha + \beta = 1$) 홀수이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 짝수이면서 홀수인 정수는 없으므로 1, 2, 3이 모두 나온다.
:::

:::exercise[법 15에서 제곱과 합동이 아닌 두 수의 곱]
1. $15$와 서로소인 모든 정수 $x$에 대하여 $x^2$이 법 $15$로 $1$이나 $4$와 합동임을 보여라.
2. $x^2 \equiv 2$, $x^2 \equiv 7$, $x^2 \equiv 14 \pmod{15}$인 정수 $x$가 모두 없음을 보여라.
3. 2에서 $2$와 $7$은 제곱과 합동이 아니고 그 곱 $14$도 제곱과 합동이 아니다. 문제 5의 가정 가운데 법 $15$에서 성립하지 않는 것은 무엇인가?
:::

:::solution
합동은 모두 법 $15$이다.

**1.** $x$를 $15$로 나눈 나머지를 $r$이라 하면 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (4)에 의해 $x \equiv r$이고 $1 \le r \le 14$이며 $\gcd(r, 15) = 1$이다. $15 = 3 \cdot 5$이므로 $3 \mid r$이거나 $5 \mid r$이면 $3$이나 $5$가 $r$과 $15$의 공약수여서 [[greatest-common-divisor|최대공약수]]의 정의의 조건 2에 의해 $\gcd(r, 15) \ge 3$이다. 그래서 $r$은 $3, 6, 9, 12$($3$의 배수)와 $5, 10$($5$의 배수)이 아니고,
$$r \in \{1, 2, 4, 7, 8, 11, 13, 14\}$$
이다. 이 수들의 제곱은 차례로
$$
\begin{aligned}
&1,\ 4,\ 16 = 15 + 1,\ 49 = 45 + 4, \\
&64 = 60 + 4,\ 121 = 120 + 1, \\
&169 = 165 + 4,\ 196 = 195 + 1
\end{aligned}
$$
이므로 $r^2 \equiv 1$이거나 $r^2 \equiv 4$이다. [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^2 \equiv r^2$이므로 $x^2 \equiv 1$이거나 $x^2 \equiv 4$이다.

**2.** $c$가 $2$, $7$, $14$ 가운데 하나라 하자. $15 - 7 \cdot 2 = 1$, $15 - 2 \cdot 7 = 1$, $15 - 14 = 1$이므로 $c$와 $15$의 양의 공약수는 $1$을 나누어 [[prime-number|소수]]의 진술에 의해 $1$뿐이고, $\gcd(c, 15) = 1$이다. $x^2 \equiv c$인 정수 $x$가 있다고 하자. 법과 서로소인 수의 성질의 (1)에 의해 $\gcd(x^2, 15) = 1$이고, [[unique-kth-roots-modulo-n|지수가 φ(n)과 서로소인 거듭제곱근]]의 (1)에 의해 $\gcd(x, 15) = 1$이다. 1에 의해 $c \equiv x^2$은 $1$이나 $4$와 합동이다. 그런데 $c$, $1$, $4$는 $0$ 이상 $14$ 이하이고 $c$는 $1$도 $4$도 아니므로, 법과 서로소인 수의 성질의 (5)에 의해 그럴 수 없다.

**3.** 문제 5는 법 $n$의 원시근 $g$가 있다고 가정한다. $15 = 3 \cdot 5$이고 $3 \ge 3$, $5 \ge 3$이며, $3$과 $5$의 양의 공약수는 $2 \cdot 3 - 5 = 1$을 나누므로 $\gcd(3, 5) = 1$이다. [[moduli-with-primitive-roots|원시근이 있는 법]]의 (1)에 의해 법 $15$의 원시근은 없으므로 이 가정이 성립하지 않는다. 그래서 법 $15$에는 이산로그도 거듭제곱 잉여 판정법의 "$2$제곱 잉여"라는 이름도 쓸 수 없고, 문제 5의 3에 해당하는 결론이 실제로 성립하지 않는다.
:::
