---
title: 폴리그–헬먼 알고리즘
title_en: Pohlig–Hellman Algorithm
aliases: [폴리그 헬먼 알고리즘, 폴리그–헬만 알고리즘, 폴리그–헬먼–실버 알고리즘, 위수를 소인수분해해 이산로그 구하기, Pohlig–Hellman–Silver algorithm]
kind: method
field: number-theory
msc: ["11Y16", "20K01", "94A60"]
level: undergrad
summary: 밑의 위수를 소인수분해해 알고 있을 때, 이산로그 문제를 위수가 소수인 부분군의 이산로그 문제 여러 개로 나누어 푸는 절차이다. 소수마다 답을 그 소수의 진법으로 한 자리씩 구하고 중국인의 나머지 정리로 합친다. 답이 없으면 없다는 것도 알아낸다.
requires: [prime-number, well-ordering-principle, division-theorem, greatest-common-divisor, euclids-lemma, prime-power-divisors, fundamental-theorem-of-arithmetic, congruence-modulo-n, chinese-remainder-theorem, group, power-in-a-group, laws-of-exponents, order-of-an-element, order-of-a-power, cyclic-subgroup, order-of-cyclic-subgroup, group-of-units-modulo-n, discrete-logarithm-problem, baby-step-giant-step, double-and-add, quadratic-residue]
sources:
  - ref: smith-pre-and-post-quantum-diffie-hellman
    loc: "2절 Abstract groups and discrete logarithms, p. 4; 12절 The difficulty of exploiting subgroup structures, pp. 20–21, Algorithm 10 (p. 21)"
    checked: original
    note: "출처는 이 절차를 Pohlig–Hellman–Silver 알고리즘이라 부르고, 위수 N 을 둘씩 서로소인 수의 거듭제곱의 곱으로 나눈 것을 입력으로 받는 Algorithm 10 으로 적으며 옳다는 증명은 싣지 않는다. 이 항목은 N 을 소수까지 분해한 경우만 다룬다. 출처의 절차는 답이 있는 입력을 받는다. 이 항목은 h 가 g 의 거듭제곱이 아닐 때 절차가 그것을 알아낸다는 것을 진술에 넣고 증명한다. 곱셈의 횟수 (라)도 이 항목이 세었다. 출처는 소수 위수인 문제의 개수가 다항식 정도라고만 적는다. 출처의 Algorithm 10 은 Line 10 에서 x_i 를 x_i N_i + y 로 갱신한다. 이 줄을 적힌 대로 따르면 자리가 뒤집힌다. 위수가 4 인 e 와 g = e 에서 N_1 = 2, e_1 = 2 로 해 보면 1 이 아니라 2 가 나온다. 이 항목은 아래 자리부터 더해 가고, 자리마다 늘 위수가 소수인 γ_i 를 밑으로 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G$가 연산을 곱셈으로 쓰는 유한 [[group|아벨군]]이고 $e_G$가 그 항등원이며 $g, h \in G$라 하자. 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이고, $g$의 [[order-of-an-element|위수]]를 $N$이라 하며 $N = \operatorname{ord}(g) \ge 2$라 하자. $N$의 소인수분해를 안다고 하자. 곧 $t$가 자연수이고 $\ell_1, \dots, \ell_t$가 서로 다른 [[prime-number|소수]]이며 $e_1, \dots, e_t$가 자연수이고
$$
N = \ell_1^{e_1} \ell_2^{e_2} \cdots \ell_t^{e_t}
$$
이다. $m_i = \ell_i^{e_i}$로 두고, $N = m_i M_i$인 자연수를 $M_i$라 하자. **폴리그–헬먼 알고리즘**(Pohlig–Hellman algorithm)은 $g^x = h$인 정수 $x$를 찾는 다음 절차이다.

1. (소수마다 나누기) $1 \le i \le t$에서 $g_i = g^{M_i}$, $h_i = h^{M_i}$, $\gamma_i = g_i^{\,\ell_i^{e_i - 1}}$을 구한다.
2. (한 자리씩 구하기) $i$마다 $x_{i,0} = 0$으로 두고 $j = 0, 1, \dots, e_i - 1$에서 차례로 다음을 한다.
   $$
   c_{i,j} = \bigl(h_i\, g_i^{-x_{i,j}}\bigr)^{\ell_i^{e_i - 1 - j}}
   $$
   을 구하고, $\gamma_i^{\,d} = c_{i,j}$이고 $0 \le d \le \ell_i - 1$인 정수 $d$를 찾는다. 그런 $d$가 없으면 "해 없음"을 출력하고 끝낸다. 있으면 그것을 $d_{i,j}$라 하고 $x_{i,j+1} = x_{i,j} + d_{i,j}\, \ell_i^{\,j}$로 둔다.
3. (합치기) 모든 $i$에서 $x \equiv x_{i,e_i} \pmod{m_i}$이고 $0 \le x \le N - 1$인 정수 $x$를 구해 출력한다.

이 절차는 다음 성질을 가진다.

- (가) (여러 법의 합동식) $m_1, \dots, m_t$가 둘씩 서로소인 자연수이면(소수의 거듭제곱이 아니어도 된다), 모든 정수 $a_1, \dots, a_t$에 대하여 모든 $i$에서 $x \equiv a_i \pmod{m_i}$인 정수 $x$가 있고, 그런 두 정수는 법 $m_1 m_2 \cdots m_t$로 합동이다. 따라서 $0 \le x \le m_1 \cdots m_t - 1$인 것은 정확히 하나이다. 3단계의 $m_i$는 이 가정을 만족한다.
- (나) (작은 문제) $\gamma_i$의 위수는 $\ell_i$이다. 2단계에서 푸는 문제는 모두 밑의 위수가 소수 $\ell_i$인 [[discrete-logarithm-problem|이산로그 문제]]이고, 그 개수는 많아야 $E = e_1 + \cdots + e_t$이다.
- (다) (답) $h \in \langle g \rangle$이면 $g^x = h$이고 $0 \le x \le N - 1$인 하나뿐인 정수 $x$를 출력한다. $h \notin \langle g \rangle$이면 "해 없음"을 출력한다.
- (라) (곱셈의 횟수) $L$이 $2^L \le N < 2^{L+1}$인 정수이면 $E \le L$이다. 거듭제곱을 [[double-and-add|두 배와 더하기]]의 (마)로 구하면, $\gamma_i^{\,d} = c_{i,j}$를 푸는 데 쓰는 것을 빼고 $G$의 곱셈은 많아야 $10EL + E$번이고, 이것은 $11L^2$ 이하이다. 역원은 $g_1, \dots, g_t$의 것만 구한다. $s_i^2 \ge \ell_i$인 자연수 $s_i$를 잡고 $\gamma_i^{\,d} = c_{i,j}$를 [[baby-step-giant-step|아기걸음–거인걸음]]으로 풀면, 여기에 곱셈이 많아야 $2\bigl(e_1(s_1 - 1) + \cdots + e_t(s_t - 1)\bigr)$번, 역원이 많아야 $E$개 더 든다.
:::

:::english
Let $G$ be a finite abelian group written multiplicatively with identity $e_G$, and let $g, h \in G$. Let $N = \operatorname{ord}(g)$ and suppose $N \ge 2$. Suppose that the prime factorization of $N$ is known: $t$ is a natural number, $\ell_1, \dots, \ell_t$ are distinct primes, $e_1, \dots, e_t$ are natural numbers and
$$
N = \ell_1^{e_1} \ell_2^{e_2} \cdots \ell_t^{e_t}.
$$
Put $m_i = \ell_i^{e_i}$ and let $M_i$ be the natural number with $N = m_i M_i$. The **Pohlig–Hellman algorithm** is the following procedure for finding an integer $x$ with $g^x = h$.

1. (Splitting by primes) For $1 \le i \le t$ compute $g_i = g^{M_i}$, $h_i = h^{M_i}$ and $\gamma_i = g_i^{\,\ell_i^{e_i - 1}}$.
2. (One digit at a time) For each $i$ put $x_{i,0} = 0$ and do the following for $j = 0, 1, \dots, e_i - 1$ in turn. Compute
   $$
   c_{i,j} = \bigl(h_i\, g_i^{-x_{i,j}}\bigr)^{\ell_i^{e_i - 1 - j}}
   $$
   and look for an integer $d$ with $\gamma_i^{\,d} = c_{i,j}$ and $0 \le d \le \ell_i - 1$. If there is none, output "no solution" and stop. Otherwise call it $d_{i,j}$ and put $x_{i,j+1} = x_{i,j} + d_{i,j}\, \ell_i^{\,j}$.
3. (Combining) Compute and output the integer $x$ with $x \equiv x_{i,e_i} \pmod{m_i}$ for all $i$ and $0 \le x \le N - 1$.

The procedure has the following properties.

- (a) (Congruences for several moduli) If $m_1, \dots, m_t$ are pairwise coprime natural numbers (not necessarily prime powers), then for all integers $a_1, \dots, a_t$ there is an integer $x$ with $x \equiv a_i \pmod{m_i}$ for all $i$, and any two such integers are congruent modulo $m_1 m_2 \cdots m_t$. Hence exactly one of them satisfies $0 \le x \le m_1 \cdots m_t - 1$. The $m_i$ in step 3 satisfy this hypothesis.
- (b) (The small problems) The order of $\gamma_i$ is $\ell_i$. Every problem solved in step 2 is a discrete logarithm problem whose base has prime order $\ell_i$, and there are at most $E = e_1 + \cdots + e_t$ of them.
- (c) (The answer) If $h \in \langle g \rangle$, the output is the unique integer $x$ with $g^x = h$ and $0 \le x \le N - 1$. If $h \notin \langle g \rangle$, the output is "no solution".
- (d) (Number of multiplications) If $L$ is the integer with $2^L \le N < 2^{L+1}$, then $E \le L$. If powers are computed by (마) of double-and-add, then, apart from solving the equations $\gamma_i^{\,d} = c_{i,j}$, at most $10EL + E$ multiplications in $G$ are used, and this is at most $11L^2$. The only inverses computed are those of $g_1, \dots, g_t$. If natural numbers $s_i$ with $s_i^2 \ge \ell_i$ are taken and the equations $\gamma_i^{\,d} = c_{i,j}$ are solved by baby-step giant-step, this costs at most $2\bigl(e_1(s_1 - 1) + \cdots + e_t(s_t - 1)\bigr)$ further multiplications and at most $E$ further inverses.
:::

## 직관

자물쇠의 번호판 여러 개가 따로 맞물려 있으면 번호 전체를 한꺼번에 맞힐 필요가 없습니다. 판을 하나씩 맞히면 됩니다. 위수가 $N$인 원소의 이산로그도 그렇습니다. 답 $x$를 법 $N$으로 아는 것은 $N$을 이루는 소수의 거듭제곱 $m_i$마다 $x$를 법 $m_i$로 아는 것과 같습니다. $g^x = h$의 양변을 $M_i$제곱하면 $g_i^x = h_i$가 되고, $g_i$의 위수는 $m_i$이므로 이 식은 $x$를 법 $m_i$로만 묻습니다.

$m_i = \ell_i^{e_i}$ 안에서도 한 번 더 나눕니다. $x$를 법 $m_i$로 $\ell_i$진법으로 적어 아래 자리부터 구합니다. 맨 아래 자리를 볼 때는 양변을 $\ell_i^{e_i - 1}$제곱해 위의 자리들을 모두 지웁니다. 그다음에는 이미 아는 자리를 $h_i$에서 걷어 내고 같은 일을 합니다. 남는 일은 자리마다 $0$부터 $\ell_i - 1$ 가운데 하나를 고르는 것입니다.

그래서 이 절차의 어려움은 $N$의 크기가 아니라 $N$의 가장 큰 소인수가 좌우합니다. $N$이 작은 소수만의 곱이면 이산로그는 (라)의 횟수로 구해집니다. $N$이 소수이면 $t = 1$, $e_1 = 1$이고 $M_1 = 1$, $\gamma_1 = g$이므로 처음 문제를 그대로 풀 뿐입니다. 이산로그를 쓰는 암호에서 위수에 큰 소인수가 있는 원소를 쓰는 까닭 하나가 여기에 있습니다. 이 항목은 큰 소인수가 있으면 문제가 어렵다고 말하지는 않습니다.

아벨군이라는 가정은 $h$가 $g$의 거듭제곱이 아닐 때 필요합니다. 그때 $(hg^{-x})^{M_i}$을 $h^{M_i}g^{-xM_i}$으로 나누어 쓰려면 $g$와 $h$가 서로 교환되어야 합니다.

## 왜 올바른가

**(가) 여러 법의 합동식.** 먼저 $1 \le k \le t - 1$이면 $m_1 \cdots m_k$와 $m_{k+1}$이 서로소입니다. 최대공약수가 $1$보다 크면 [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 (1)에 의해 그것을 나누는 소수 $p$가 있습니다. $p \mid m_1 \cdots m_k$이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 어떤 $m_r$($r \le k$)을 나누고, $p \mid m_{k+1}$이므로 $m_r$과 $m_{k+1}$이 서로소라는 가정에 어긋납니다.

$t$에 대한 귀납법을 씁니다. $t = 1$이면 $x = a_1$이 해이고, 두 해는 법 $m_1$로 합동입니다. $t \ge 2$이고 $t - 1$개일 때 성립한다고 합시다. 처음 $t - 1$개의 합동식의 해 $x'$이 있고, 이 합동식들의 해는 정확히 $x \equiv x' \pmod{m_1 \cdots m_{t-1}}$인 정수 $x$입니다. 해끼리 합동이라는 것이 귀납 가정이고, 거꾸로 $x'$과 합동인 정수는 $m_i \mid m_1 \cdots m_{t-1}$이므로 모두 해입니다. [[chinese-remainder-theorem|중국인의 나머지 정리]]를 서로소인 두 법 $m_1 \cdots m_{t-1}$, $m_t$에 쓰면 $x \equiv x'$, $x \equiv a_t$인 $x$가 있고, 두 해는 법 $m_1 \cdots m_t$로 합동이며, $0$ 이상 $m_1 \cdots m_t - 1$ 이하인 것이 하나뿐입니다.

3단계에서 $i \ne r$이면 $\ell_i^{e_i}$과 $\ell_r^{e_r}$은 서로소입니다. $\ell_i \nmid \ell_r^{e_r}$이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\ell_r^{e_r}$의 양의 약수는 $\ell_r$의 거듭제곱이고, 같은 항목의 (6)에 의해 그 가운데 소수는 $\ell_r$뿐입니다) 같은 항목의 (4)를 쓰면 됩니다.

**(나) 작은 문제.** [[order-of-a-power|거듭제곱의 위수]]의 (4)에 의해 $g_i = g^{M_i}$의 위수는 $m_i = \ell_i^{e_i}$이고, 다시 $\gamma_i$의 위수는 $\ell_i$입니다. 2단계는 $i$마다 많아야 $e_i$번 문제를 풉니다. 이산로그 문제의 (2)에 의해 $0 \le d \le \ell_i - 1$인 해는 있으면 하나뿐입니다.

**(다) 답.** 먼저 $h = g^k$인 정수 $k$가 있다고 합시다. $i$를 고정하고, 모든 $0 \le j \le e_i$에서 $x_{i,j}$가 정해지고 $k \equiv x_{i,j} \pmod{\ell_i^{\,j}}$임을 $j$에 대한 귀납법으로 보입니다. $j = 0$이면 법이 $1$이므로 성립합니다. $j < e_i$에서 $k = x_{i,j} + \ell_i^{\,j} w$($w$는 정수)라 합시다. $h_i = g^{kM_i} = g_i^{\,k}$이므로 [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해
$$
\begin{aligned}
c_{i,j} &= \bigl(g_i^{\,k - x_{i,j}}\bigr)^{\ell_i^{e_i - 1 - j}} \\
&= g_i^{\,w\, \ell_i^{e_i - 1}} = \gamma_i^{\,w}
\end{aligned}
$$
입니다. $\gamma_i$의 위수가 $\ell_i$이므로 $w$를 $\ell_i$로 나눈 나머지가 2단계의 $d$이고, $w \equiv d_{i,j} \pmod{\ell_i}$입니다. 따라서 $k = x_{i,j} + \ell_i^{\,j} w \equiv x_{i,j+1} \pmod{\ell_i^{\,j+1}}$입니다. 귀납법이 끝났습니다. $j = e_i$로 두면 $k \equiv x_{i,e_i} \pmod{m_i}$이고, 이것이 모든 $i$에서 성립하므로 (가)에 의해 $k \equiv x \pmod N$입니다. $\operatorname{ord}(g) = N$이므로 $g^x = g^k = h$입니다. $0$ 이상 $N - 1$ 이하인 해는 이산로그 문제의 (2)에 의해 하나뿐입니다.

이제 절차가 3단계까지 가서 $x$를 출력했다고만 가정하고 $g^x = h$를 보입니다. 이것이 보여지면 $h \notin \langle g \rangle$일 때 절차가 "해 없음"으로 끝난다는 것이 나옵니다. $j = e_i - 1$에서 $\gamma_i^{\,d_{i,j}} = c_{i,j}$는
$$
g_i^{\,d_{i,j}\, \ell_i^{\,j}} = h_i\, g_i^{-x_{i,j}},
$$
곧 $h_i = g_i^{\,x_{i,e_i}}$입니다. $g_i$의 위수가 $m_i$이고 $x \equiv x_{i,e_i} \pmod{m_i}$이므로 $h_i = g_i^{\,x}$입니다. $u = h g^{-x}$으로 두면 $G$가 아벨군이므로 모든 $i$에서
$$
u^{M_i} = h_i\, g_i^{-x} = e_G
$$
입니다. 따라서 $u$의 위수 $q$는 유한하고 모든 $M_i$를 나눕니다([[order-of-an-element|원소의 위수]]의 (2)). $q > 1$이면 $q$를 나누는 소수 $p$가 있고, $p \mid M_1$이므로 $p \mid N$이며, 유클리드 보조정리에 의해 $p$는 어떤 $\ell_i$입니다. 그런데 $M_i$는 $\ell_i$가 아닌 소수의 거듭제곱들의 곱이거나 $1$이므로 $\ell_i \nmid M_i$이고, 이것은 $q \mid M_i$에 어긋납니다. 그러므로 $q = 1$, $u = e_G$이고 $h = g^x$입니다.

**(라) 곱셈의 횟수.** $\ell_i \ge 2$이므로 $2^E \le N < 2^{L+1}$이고 $E \le L$입니다. 절차에 나오는 거듭제곱의 지수는 $0$ 이상 $N$ 이하입니다. 두 배와 더하기의 (가), (다), (마)에 의해 그런 거듭제곱 하나에 곱셈이 많아야 $2L$번 듭니다. 지수가 $0$이면 곱셈이 없습니다. $i$마다 $g_i$, $h_i$, $\gamma_i$를 구하는 데 거듭제곱이 셋이고, 역원 $g_i^{-1}$을 한 번 구해 둡니다. 자리 하나마다 $(g_i^{-1})^{x_{i,j}}$과 $\ell_i^{e_i - 1 - j}$제곱으로 거듭제곱이 둘이고 곱셈이 한 번입니다. 모두 더하면
$$
(3t + 2E) \cdot 2L + E \le 10EL + E \le 11L^2
$$
번 이하입니다. $t \le E$와 $E \le L$, 그리고 $N \ge 2$이므로 $L \ge 1$이라는 것을 썼습니다. 아기걸음–거인걸음의 (다)에 의해 $\gamma_i^{\,d} = c_{i,j}$ 하나에 곱셈이 많아야 $2(s_i - 1)$번, 역원이 하나 들고, 그런 문제는 $i$마다 많아야 $e_i$개입니다.

## 예시와 반례

:::example[법 $109$에서 밑이 $6$인 $51$의 이산로그]
$109 < 11^2$이고 $109 = 3 \cdot 36 + 1 = 5 \cdot 21 + 4 = 7 \cdot 15 + 4$이며 $109$는 홀수이므로, $109$는 $2$부터 $10$까지의 어느 수로도 나누어떨어지지 않아 [[quadratic-residue|이차잉여]]의 (8)에 의해 소수입니다. $U(109)$([[group-of-units-modulo-n|법 n의 단원군]])의 원소는 $108 = 2^2 \cdot 3^3$개입니다. 아래의 $\gamma_1$, $\gamma_2$가 $[1]$이 아니므로 $6^{54} \not\equiv 1$, $6^{36} \not\equiv 1$이고, $[6]$의 위수는 $108$의 약수이면서 $54$와 $36$은 나누지 않으므로 $108$입니다. $6^x \equiv 51 \pmod{109}$을 풉니다.

$\ell_1 = 2$에서 $M_1 = 27$이고 $g_1 = 6^{27} \equiv 33$, $h_1 = 51^{27} \equiv 33$, $\gamma_1 \equiv 33^2 \equiv 108$입니다.

- $j = 0$: $c = 33^2 \equiv 108$이므로 $d = 1$이고 $x_{1,1} = 1$입니다.
- $j = 1$: $c = 33 \cdot 33^{-1} = 1$이므로 $d = 0$이고 $x_{1,2} = 1$입니다.

$\ell_2 = 3$에서 $M_2 = 4$이고 $g_2 = 6^4 \equiv 97$, $h_2 = 51^4 \equiv 7$, $\gamma_2 \equiv 97^9 \equiv 63$, $\gamma_2^2 \equiv 45$입니다.

- $j = 0$: $c = 7^9 \equiv 63$이므로 $d = 1$이고 $x_{2,1} = 1$입니다.
- $j = 1$: $c = (7 \cdot 97^{-1})^3 \equiv 1$이므로 $d = 0$이고 $x_{2,2} = 1$입니다.
- $j = 2$: $c = 7 \cdot 97^{-1} \equiv 63$이므로 $d = 1$이고 $x_{2,3} = 1 + 9 = 10$입니다.

$x \equiv 1 \pmod 4$, $x \equiv 10 \pmod{27}$이고 $0 \le x \le 107$인 것은 $x = 37$입니다. 표에서 고른 것은 원소가 $2$개와 $3$개인 부분군 안의 자리 다섯 개뿐입니다.
:::

:::example[답이 없는 입력]
$U(13)$에서 $g = [3]$은 위수가 $3$이고 $h = [12]$라 합시다. $t = 1$, $\ell_1 = 3$, $M_1 = 1$이므로 $c_{1,0} = h = [12]$입니다. $\gamma_1 = [3]$의 거듭제곱은 $[1]$, $[3]$, $[9]$뿐이므로 절차는 "해 없음"을 출력합니다.
:::

:::counterexample[아는 자리를 걷어 내지 않는 실수]
위의 $\ell_2 = 3$에서 $j = 1$일 때 $c$를 $(h_2 g_2^{-1})^3$ 대신 $h_2^{\,3} = 7^3 = 343 \equiv 16$으로 구하면, $16$은 $\gamma_2$의 거듭제곱 $1$, $63$, $45$ 가운데 없습니다. 답이 있는데도 자리를 정할 수 없습니다. $x_{2,1} = 1$을 걷어 내야 남은 원소가 위수가 $3$인 부분군으로 들어옵니다.
:::

:::counterexample[큰 소인수가 남는 위수]
$U(107)$의 원소는 $106 = 2 \cdot 53$개입니다. 위수가 $106$인 원소를 밑으로 하면 절차는 $x$의 홀짝을 쉽게 알려 주지만, 위수가 $53$인 원소를 밑으로 하는 이산로그 문제가 그대로 남습니다. 이 문제에는 이 절차가 도움이 되지 않습니다.
:::

## 확인 질문

:::check[$N = 2^e$이고 $h \in \langle g \rangle$이면 2단계에서 $d$를 찾는 일은 어떻게 됩니까?]
$\gamma_1$의 위수가 $2$이므로 $c_{1,j}$는 항등원이거나 $\gamma_1$입니다. 항등원이면 $d = 0$, 아니면 $d = 1$입니다. 한 자리마다 견주기 한 번이면 되고, 답 $x$의 이진 자리가 아래부터 하나씩 나옵니다.
:::

:::check[$N$의 분해를 다 모르고 $N = m_1 m_2$, $\gcd(m_1, m_2) = 1$만 알면 무엇을 할 수 있습니까?]
$g^{m_2}$과 $h^{m_2}$에서 $x$를 법 $m_1$로, $g^{m_1}$과 $h^{m_1}$에서 법 $m_2$로 묻는 두 문제로 나눌 수 있습니다. 밑의 위수는 각각 $m_1$, $m_2$입니다. 두 답을 (가)로 합치면 $x$를 법 $N$으로 압니다. 다만 $m_1$, $m_2$ 안에서 더 나누는 일은 하지 못합니다.
:::
