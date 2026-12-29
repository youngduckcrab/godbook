---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[두 배로 옮기는 기계의 기록]
계수기가 $2$개이고 상태가 $q, p, s, h$이며 시작 상태가 $q$, 멈춤 상태가 $h$인 [[counter-machine|계수기 기계]] $\mathcal{N}$의 명령표가 다음과 같다고 하자.
$$
\begin{aligned}
I(q) &= \operatorname{dec}(1, p, h), \\
I(p) &= \operatorname{inc}(2, s), \\
I(s) &= \operatorname{inc}(2, q)
\end{aligned}
$$

1. 모든 수 $a$, $b$에서 $(q, \langle a, b \rangle)$에서 시작한 계산이 정확히 $3a + 1$걸음 뒤에 $(h, \langle 0, b + 2a \rangle)$에서 멈춤을 보여라.
2. [[computation-history-grammars|계산 기록의 문법]]의 $L_1$과 $L_2(x)$를 이 기계로 만들고 $a_1 = \mathsf{a}$, $a_2 = \mathsf{b}$로 쓰자. $L_1 \cap L_2(1)$의 가장 짧은 단어를 적어라.
3. $L_1 \cap L_2(x)$의 가장 짧은 단어에 적히는 배치의 개수를 $x$로 나타내라.
:::

:::solution
**1.** $a$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $a = 0$이면 $(q, \langle 0, b \rangle) \to (h, \langle 0, b \rangle)$로 한 걸음이다. $a \ge 1$이면
$$
\begin{aligned}
(q, \langle a, b \rangle) &\to (p, \langle a - 1, b \rangle) \\
&\to (s, \langle a - 1, b + 1 \rangle) \\
&\to (q, \langle a - 1, b + 2 \rangle)
\end{aligned}
$$
이고, 귀납 가정에 의해 $3(a - 1) + 1$걸음을 더 가서 $(h, \langle 0, b + 2 + 2(a - 1) \rangle)$에 이른다. 걸음은 모두 $3a + 1$이고 마지막 배치는 $(h, \langle 0, b + 2a \rangle)$이다.

**2.** $L_1 \cap L_2(x)$의 단어는 배치의 열 $c_1, \dots, c_{2k}$를 홀수째는 그대로, 짝수째는 뒤집어 적은 것이다. 여기서 $c_1 = (q, \langle x, 0 \rangle)$이고 이웃한 배치마다 $c_i \dashrightarrow c_{i+1}$이며 $c_{2k}$는 멈춤 배치이다. $c \dashrightarrow d$인 $d$는 $c$마다 하나이므로 이 열은 계산의 배치를 적고 멈춤 배치를 되풀이한 것이다. $x = 1$이면 배치는
$$
\begin{gathered}
(q, \langle 1, 0 \rangle),\ (p, \langle 0, 0 \rangle),\ (s, \langle 0, 1 \rangle), \\
(q, \langle 0, 2 \rangle),\ (h, \langle 0, 2 \rangle)
\end{gathered}
$$
로 다섯 개이다. 개수가 짝수이어야 하므로 멈춤 배치를 한 번 더 적는다. 가장 짧은 단어는
$$
q\mathsf{a}\#p\#s\mathsf{b}\#\mathsf{bb}q\#h\mathsf{bb}\#\mathsf{bb}h\#
$$
이다.

**3.** 1에 의해 처음부터 멈출 때까지의 배치는 $3x + 2$개이다. $x$가 짝수이면 이 수가 짝수이므로 답은 $3x + 2$이고, $x$가 홀수이면 하나를 되풀이하여 $3x + 3$이다. 뒤의 배치까지 적은 단어가 더 길므로 가장 짧은 단어는 이것이다.
:::

:::exercise[60보다 작은 문법의 부호]
[[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]에서 정한 문법의 부호 가운데 $60$보다 작은 것을 모두 구하고, 각각의 $L(g)$를 구하라. [[code-of-finite-sequence|유한열의 부호]]에서 $\operatorname{code}(s \frown \langle a \rangle) = 2^{\operatorname{code}(s)}(2a + 1)$이라는 것을 써도 된다.
:::

:::solution
주어진 식은 $\operatorname{pair}(x, y) + 1 = 2^x(2y + 1)$에서 나온다([[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)).

*길이가 $1$인 것.* $g = \operatorname{code}(m) = 2m + 1$은 모두 문법의 부호이고 규칙이 없다. 곧 $60$보다 작은 홀수 $30$개는 모두 문법의 부호이고 $L(g) = \emptyset$이다.

*규칙의 부호.* 첫 성분이 홀수인 열의 부호 $r$ 가운데 작은 것을 찾는다. 길이가 $1$이면 $r = 2X + 1$($X$는 홀수)이므로 $3, 7, 11, 15, \dots$이다. 길이가 $2$ 이상이면 마지막 성분을 뺀 열의 부호도 첫 성분이 홀수인 열의 부호이므로 $3$ 이상이고, $r = 2^k(2a + 1)$에서 $k \ge 3$이다. $k = 3$이면 $r = 8, 24, \dots$이고 $k \ge 7$이면 $r \ge 128$이다. 따라서 $14$ 이하인 것은 $3, 7, 8, 11$뿐이다.

*길이가 $2$ 이상인 것.* 마지막 규칙의 부호를 $r$, 나머지의 부호를 $n$이라 하면 $n \ge 1$이고 $g = 2^n(2r + 1)$이다. $r \ge 3$이므로 $2^n \cdot 7 < 60$이고 $n \le 3$이다.
- $n = 1$이면 나머지는 $\langle 0 \rangle$이고 글자가 없다. $2r + 1 < 30$에서 $r \le 14$이다. $r = 8 = \operatorname{code}(1, 0)$은 글자 $0$을 쓰므로 안 된다. $r = 3, 7, 11$은 규칙 $1 \to \varepsilon$, $3 \to \varepsilon$, $5 \to \varepsilon$이고 $g = 14, 30, 46$이다.
- $n = 2 = \operatorname{code}(0, 0)$이면 둘째 성분 $0$이 규칙의 부호가 아니므로 안 된다.
- $n = 3$이면 나머지는 $\langle 1 \rangle$이고 글자가 $0$ 하나이다. $8(2r + 1) < 60$에서 $r = 3$이고 $g = 56$이다.

따라서 문법의 부호는 홀수 $30$개와 $14, 30, 46, 56$이다. $14$와 $56$의 규칙은 $1 \to \varepsilon$이므로 $L(14) = L(56) = \{\varepsilon\}$이다. $30$과 $46$에는 왼쪽이 시작 변수 $1$인 규칙이 없으므로 $L(30) = L(46) = \emptyset$이다.
:::

:::exercise[모호함의 증인]
$g$가 문법의 부호이고 문법 $G_g$가 [[ambiguous-grammar|모호하다]]는 수 $g$ 전체의 집합을 $\mathrm{AMB}$라 하자.

1. $3$자리 관계 $\operatorname{Lm}(g, \rho, t)$를 다음과 같이 정한다. $g$는 문법의 부호이고, $\rho = \operatorname{code}(r_1, \dots, r_n)$의 성분은 모두 $G_g$의 규칙의 부호 $(g)_p$($2 \le p \le \operatorname{lh}(g)$) 가운데 하나이며, $t = \operatorname{code}(t_0, \dots, t_n)$에서 $t_0, \dots, t_n$은 시작 변수 $1$에서 $\mathsf{B}_{(g)_1}$ 위의 단어로 가는, 규칙을 $r_1, \dots, r_n$의 차례로 쓰는 맨 왼쪽 유도의 기호열의 부호이다. $\operatorname{Lm}$이 원시 재귀 관계임을 보여라.
2. $\mathrm{AMB}$가 계산 가능 열거 집합임을 보여라.
:::

:::solution
$\operatorname{lh}$, $(m)_i$, $\operatorname{app}$, $\operatorname{conc}$는 [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해, 나머지 $\operatorname{rem}$은 [[division-and-primes-are-primitive-recursive|몫과 나머지의 원시 재귀성]]의 (2)에 의해 원시 재귀 함수이다. 원시 재귀 함수의 등식과 부등식, 그것의 논리 연산과 유계 한정은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(4)에 의해 원시 재귀 관계이다.

**1.** $\operatorname{Even}(u)$를 $1 \le i \le \operatorname{lh}(u)$인 모든 $i$에서 $(u)_i$가 짝수라는 관계라 하자. 유한열의 부호의 (5)에 의해 원시 재귀 관계이고, $u$가 변수 없는 기호열의 부호라는 뜻이다.

기호열의 부호 $x$에서 규칙의 부호 $r$로 가는 맨 왼쪽 한 걸음의 결과가 $y$라는 관계 $\operatorname{St}(r, x, y)$는, 다음을 만족하는 $u \le x$, $\beta \le x$, $\delta \le r$가 있다는 것이다.
$$
\begin{gathered}
\operatorname{Even}(u), \\
r = \operatorname{conc}(\operatorname{app}(0, (r)_1), \delta), \\
x = \operatorname{conc}(\operatorname{app}(u, (r)_1), \beta), \\
y = \operatorname{conc}(\operatorname{conc}(u, \delta), \beta)
\end{gathered}
$$
$u$는 가장 왼쪽 변수 앞의 단어, $\beta$는 그 뒤의 기호열, $\delta$는 규칙의 오른쪽의 부호이다. 유한열의 부호의 (2)(ii)에 의해 부분열의 부호는 전체의 부호 이하이므로 세 한계가 맞다. 유계 한정이므로 $\operatorname{St}$는 원시 재귀 관계이다.

$\operatorname{Lm}(g, \rho, t)$는 다음이 모두 성립한다는 것이다.
- $\operatorname{CfgC}(g)$이고 $\operatorname{lh}(t) = \operatorname{lh}(\rho) + 1$이다.
- $(t)_1 = \operatorname{app}(0, 1)$이고 $\operatorname{Even}((t)_{\operatorname{lh}(t)})$이다.
- $1 \le j \le \operatorname{lh}(\rho)$인 모든 $j$에서, $(\rho)_j = (g)_p$이고 $2 \le p \le \operatorname{lh}(g)$인 $p$가 있으며 $\operatorname{St}((\rho)_j, (t)_j, (t)_{j+1})$이다.

$\operatorname{CfgC}$는 [[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]의 (2)에 의해 원시 재귀 관계이고 나머지도 위의 연산으로 만들어진다. 유도에 나오는 짝수는 모두 규칙의 오른쪽에서 온 것이라 $2 \cdot (g)_1$보다 작으므로, 끝이 변수 없는 기호열이면 $\mathsf{B}_{(g)_1}$ 위의 단어이다.

**2.** 규칙이 같으면 부호가 같고 부호가 같으면 규칙이 같으므로, 규칙열이 다른 것은 $\rho$가 다른 것이다. 모호한 문법의 (1)에 의해, $g \in \mathrm{AMB}$인 것은 정확히 다음을 만족하는 $\rho, t, \rho', t'$이 있을 때이다.
$$
\begin{gathered}
\operatorname{Lm}(g, \rho, t), \quad \operatorname{Lm}(g, \rho', t'), \quad \rho \ne \rho', \\
(t)_{\operatorname{lh}(t)} = (t')_{\operatorname{lh}(t')}
\end{gathered}
$$
네 수를 하나로 묶어 $y = \operatorname{code}(\rho, t, \rho', t')$으로 두고, 위의 조건에서 네 수를 $(y)_1, (y)_2, (y)_3, (y)_4$로 바꾼 관계를 $R(g, y)$라 하자. 원시 재귀 관계의 (3)에 의해 $R$은 원시 재귀 관계이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. $\mathrm{AMB} = \{g : \exists y\, R(g, y)\}$이므로 [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $\mathrm{AMB}$는 계산 가능 열거 집합이다.
:::

:::exercise[길이마다 단어의 개수만 견주기]
문법의 부호 $g$와 수 $n$에 대하여 $L(g)$의 단어 가운데 길이가 $n$인 것의 개수를 $c(g, n)$으로 쓰고, $g$가 문법의 부호가 아니면 $c(g, n) = 0$으로 둔다. 다음 집합을 생각한다.
$$
\begin{aligned}
\mathrm{CNT} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1, \text{ 모든 } n \text{에서} \\
&c(g, n) = c(g', n)\}
\end{aligned}
$$

1. $c$가 $2$자리 원시 재귀 함수임을 보여라.
2. $\mathbb{Z}_{\ge 0} - \mathrm{CNT}$가 계산 가능 열거 집합임을 보여라.
3. $\mathrm{CNT}$가 계산 가능 열거 집합이 아님을 보여라.
:::

:::solution
**1.** $\operatorname{Gen}(g, u)$이고 $\operatorname{lh}(u) = n$이라는 $3$자리 관계는 [[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]의 (2)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(3)에 의해 원시 재귀 관계이다. 그 특성함수를 $\chi(g, n, u)$라 하고
$$
\begin{aligned}
C(g, n, 0) &= 0, \\
C(g, n, y + 1) &= C(g, n, y) \\
&\quad + \chi(g, n, y)
\end{aligned}
$$
로 두면 $C$는 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이고, $C(g, n, y)$는 $u < y$이고 $u$가 길이 $n$인 $L(g)$의 단어의 부호인 $u$의 개수이다. 서로 다른 단어는 부호가 다르다. $L(g)$의 단어의 글자는 $2 \cdot (g)_1$ 이하이므로 [[code-of-finite-sequence|유한열의 부호]]의 (2)(iv)에 의해 길이 $n$인 단어의 부호는 $\operatorname{rep}(2 \cdot (g)_1, n)$ 이하이다. 따라서
$$
\begin{aligned}
&c(g, n) \\
&\quad = C\bigl(g, n, \operatorname{rep}(2 \cdot (g)_1, n) + 1\bigr)
\end{aligned}
$$
이고, 원시 재귀 함수의 합성이므로 원시 재귀 함수이다. $g$가 문법의 부호가 아니면 $\operatorname{Gen}(g, u)$가 늘 거짓이므로 값은 $0$이다.

**2.** $e$에 대하여 $g = \operatorname{left}(e)$, $g' = \operatorname{right}(e)$로 두면 $e = \operatorname{pair}(g, g')$이다. $e \notin \mathrm{CNT}$인 것은 다음을 만족하는 수 $n$이 있는 것이다: $\operatorname{CfgC}(g)$, $\operatorname{CfgC}(g')$, $(g)_1 = (g')_1$ 가운데 성립하지 않는 것이 있거나 $c(g, n) \ne c(g', n)$이다. "$n$이 있다" 뒤의 $e$와 $n$에 관한 관계는 1과 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4), 원시 재귀 관계의 (1)–(3)에 의해 원시 재귀 관계이므로 재귀 관계이다. 따라서 여집합은 [[computably-enumerable-set|계산 가능 열거 집합]]이다.

**3.** 정지 집합 $\mathrm{K}$는 계산 가능 열거 집합이므로([[halting-problem|정지 문제]]의 (1)), [[universality-and-equivalence-problems-are-undecidable|전체 문제와 같음 문제는 결정할 수 없다]]의 (1)을 $A = \mathrm{K}$에 써서 $m$과 $f$를 얻는다. 규칙이 $1 \to \varepsilon$과 $1 \to z1$($z \in \mathsf{B}_m$)인 문법은 $\mathsf{B}_m$ 위의 모든 단어를 만든다. 이 문법의 부호 $g_0$을 하나 고정하면 $(g_0)_1 = m$이고 $L(g_0) = (\mathsf{B}_m)^*$이다.

모든 $x$에서 $x \notin \mathrm{K}$인 것은 정확히 $\operatorname{pair}(f(x), g_0) \in \mathrm{CNT}$일 때임을 보인다. $x \notin \mathrm{K}$이면 $L(f(x)) = L(g_0)$이므로 개수가 모두 같다. 거꾸로 모든 $n$에서 $c(f(x), n) = c(g_0, n)$이라 하자. 길이가 $n$인 $L(f(x))$의 단어 전체는 길이가 $n$인 $\mathsf{B}_m$ 위의 단어 전체의 부분집합이다. 뒤의 것은 유한집합이고 원소의 개수가 같으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 두 집합은 같다. 모든 $n$에서 그러하므로 $L(f(x)) = (\mathsf{B}_m)^*$이고 $x \notin \mathrm{K}$이다.

$x$에서 값이 $\operatorname{pair}(f(x), g_0)$인 함수는 원시 재귀 함수이므로 재귀 함수이고, $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $\mathrm{CNT}$로 환원한다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이 아니므로([[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)), [[many-one-reduction|다대일 환원]]의 (4)에 의해 $\mathrm{CNT}$도 아니다.
:::

:::exercise[부호를 고쳐 다른 문법에 끼워 넣기]
다음 두 문제에서 쓸 도구이다. 수 $m$, $m'$과 짝수 $c \ge 2$, $1$자리 원시 재귀 함수 $e$, 준동형 $h : (\mathsf{B}_m)^* \to (\mathsf{B}_{m'})^*$, 수 $\sigma_1, \dots, \sigma_s$($s \ge 1$)가 고정되어 있고 다음을 만족한다고 하자.
- $X$가 홀수이면 $e(X) = \operatorname{code}(X + c)$이고, $z \in \mathsf{B}_m$이면 $e(z)$는 단어 $h(z)$의 부호이다.
- 각 $\sigma_i$는 첫 성분이 $c$보다 작은 홀수이고, 다른 성분은 $1 + c$ 이하인 홀수이거나 $\mathsf{B}_{m'}$의 원소인 열의 부호이다. 어떤 $\sigma_i$에는 $1 + c$가 성분으로 나온다.

$r = \operatorname{code}(X_1, \dots, X_k)$이면 $\theta(r) = \operatorname{conc}(\dots\operatorname{conc}(0, e(X_1))\dots, e(X_k))$, 곧 $e(X_1), \dots, e(X_k)$가 나타내는 열을 차례로 이은 열의 부호라 하자. 수 $g$에 대하여
$$
\begin{aligned}
T(g) = \operatorname{code}(&m', \theta((g)_2), \dots, \\
&\theta((g)_{\operatorname{lh}(g)}), \sigma_1, \dots, \sigma_s)
\end{aligned}
$$
로 둔다. $\operatorname{lh}(g) \le 1$이면 $\theta$의 항은 없다.

1. $T$가 원시 재귀 함수임을 보여라.
2. $g$가 문법의 부호이고 $(g)_1 = m$이면, $T(g)$는 문법의 부호이고 $(T(g))_1 = m'$이며 $G_{T(g)}$의 변수 $1 + c$가 만드는 언어는 $h(L(g))$임을 보여라.
:::

:::solution
**1.** [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 $\operatorname{lh}$, $(m)_i$, $\operatorname{app}$, $\operatorname{conc}$는 원시 재귀 함수이다. 따라서
$$
\begin{aligned}
\Theta(r, 0) &= 0, \\
\Theta(r, j + 1) &= \operatorname{conc}(\Theta(r, j), \\
&\qquad e((r)_{j+1}))
\end{aligned}
$$
로 정한 $\Theta$는 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이고 $\theta(r) = \Theta(r, \operatorname{lh}(r))$도 그렇다. 또
$$
\begin{aligned}
F(g, 0) &= \operatorname{code}(m'), \\
F(g, j + 1) &= \operatorname{app}(F(g, j), \\
&\qquad \theta((g)_{j+2}))
\end{aligned}
$$
로 정한 $F$도 원시 재귀 함수이다. $b = \operatorname{code}(\sigma_1, \dots, \sigma_s)$는 고정된 수이고
$$
T(g) = \operatorname{conc}\bigl(F(g, \operatorname{lh}(g) \mathbin{\dot{-}} 1), b\bigr)
$$
이므로 $T$는 원시 재귀 함수이다.

**2.** 기호열 $\alpha$에서 홀수 $X$를 $X + c$로, $z \in \mathsf{B}_m$을 단어 $h(z)$로 바꾼 기호열을 $\bar{h}(\alpha)$로 쓰자. $\bar{h}(\alpha\beta) = \bar{h}(\alpha)\bar{h}(\beta)$이고, 단어 $w$에서는 $\bar{h}(w) = h(w)$이다. $r = (g)_p$가 규칙 $(X, \gamma)$의 부호이면 $\theta(r)$는 $(X + c, \bar{h}(\gamma))$의 부호이다. $c$가 짝수이므로 $X + c$는 홀수이고, $\bar{h}(\gamma)$의 짝수 성분은 $\mathsf{B}_{m'}$의 원소이다. $\sigma_i$도 조건에 의해 규칙의 부호이므로 $T(g)$는 문법의 부호이고 첫 성분은 $m'$이다.

$G_{T(g)}$의 규칙 가운데 왼쪽이 $1 + c$ 이상인 것은 옮긴 규칙 $(X + c, \bar{h}(\gamma))$, $(X, \gamma) \in P_g$뿐이다. $\sigma_i$의 왼쪽은 $c$보다 작기 때문이다. 어떤 $\sigma_i$에 $1 + c$가 나오므로 $1 + c$는 이 문법의 변수이다.

*$\supseteq$.* $G_g$에서 $\alpha \Rightarrow \beta$이면 $G_{T(g)}$에서 $\bar{h}(\alpha) \Rightarrow \bar{h}(\beta)$이다. $\alpha = \alpha_1X\alpha_2$, $\beta = \alpha_1\gamma\alpha_2$에 $\bar{h}$를 쓰면 된다. 따라서 $1 \Rightarrow^{*} w$이면 $1 + c \Rightarrow^{*} h(w)$이다.

*$\subseteq$.* $G_{T(g)}$의 변수 가운데 $1 + c$ 이상인 것은 모두 $X \in V_g$로 $X + c$ 꼴이다. 이런 변수에서는 $K_{X+c} = h(L_X(G_g))$로, $c$보다 작은 변수 $Y$에서는 $K_Y = (\mathsf{B}_{m'})^*$로 두고 [[splitting-a-derivation|유도를 나누기]]의 (4)의 조건을 확인한다. 왼쪽이 $c$보다 작은 규칙에서는 볼 것이 없다. 옮긴 규칙 $(X + c, \bar{h}(X_1 \cdots X_k))$에서, $X_i$가 홀수이면 그 자리의 언어는 $h(L_{X_i}(G_g))$이고, $X_i = z$가 글자이면 $h(z)$의 글자들의 언어를 이은 것이 $\{h(z)\} = h(L_z(G_g))$이다. 유도를 나누기의 (3)에 의해
$$
\begin{aligned}
&h(L_{X_1}(G_g)) \cdots h(L_{X_k}(G_g)) \\
&\quad = h(L_{X_1 \cdots X_k}(G_g)) \\
&\quad \subseteq h(L_X(G_g))
\end{aligned}
$$
이므로 조건이 맞는다. 따라서 변수 $1 + c$가 만드는 언어는 $h(L_1(G_g)) = h(L(g))$에 들어 있다.
:::

:::exercise[문법의 언어가 정규언어인가]
$g$가 문법의 부호이고 $L(g)$가 $\mathsf{B}_{(g)_1}$ 위의 정규언어인 수 $g$ 전체의 집합을 $\mathrm{REG}$라 하자. $m$이 수이고
$$
\begin{gathered}
\mathsf{d} = 2m, \quad \mathsf{a} = 2m + 2, \\
\mathsf{b} = 2m + 4
\end{gathered}
$$
라 하자. $\mathsf{B}_{m+3}$은 $\mathsf{B}_m$에 이 세 글자를 더한 알파벳이다. $L \subseteq (\mathsf{B}_m)^*$에 대하여
$$
\begin{aligned}
L' = {}&L\{\mathsf{d}\}\{\mathsf{a}, \mathsf{b}\}^{\star} \\
&\cup (\mathsf{B}_m)^*\{\mathsf{d}\}\{\mathsf{a}^n\mathsf{b}^n : n \ge 0\}
\end{aligned}
$$
로 둔다.

1. $L'$이 정규언어인 것은 정확히 $L = (\mathsf{B}_m)^*$일 때임을 보여라.
2. 앞 문제에서 $m' = m + 3$, $c = 8$로 두고 $e$, $h$와 $\sigma_i$를 알맞게 정하여, $(g)_1 = m$인 모든 문법의 부호 $g$에서 $L(T(g)) = L(g)'$이 되게 하라.
3. $\mathrm{REG}$가 계산 가능 열거 집합이 아니고, 따라서 결정가능 집합도 아님을 보여라.
:::

:::solution
**1.** $L = (\mathsf{B}_m)^*$이면 둘째 언어가 첫째 언어에 들어 있어 $L' = (\mathsf{B}_m)^*\{\mathsf{d}\}\{\mathsf{a}, \mathsf{b}\}^{\star}$이고, [[kleenes-theorem|클리니 정리]]의 (2)에 의해 정규언어이다.

$L \ne (\mathsf{B}_m)^*$이면 $w \in (\mathsf{B}_m)^* - L$을 잡는다. $\mathsf{d} \notin \mathsf{B}_m$이므로 $w\mathsf{d}v \in L'$일 때 $\mathsf{d}$ 앞의 단어는 $w$이다. $w \notin L$이므로 이 단어는 둘째 언어의 원소이고, 따라서
$$
\begin{aligned}
&\{v : w\mathsf{d}v \in L'\} \\
&\quad = \{\mathsf{a}^n\mathsf{b}^n : n \ge 0\}
\end{aligned}
$$
이다. $L'$이 정규언어라면 이 왼쪽 몫도 [[left-quotient-of-a-language|언어의 왼쪽 몫]]의 (5)에 의해 정규언어인데, [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (2)(i)에 어긋난다.

**2.** $h$는 $h(z) = z$로 정한다. $e(z) = \operatorname{code}(z + 8 \cdot \operatorname{rem}(2, z))$로 두면, $z$가 홀수일 때 $\operatorname{code}(z + 8)$이고 짝수일 때 $\operatorname{code}(z)$이다. $\operatorname{rem}$은 [[division-and-primes-are-primitive-recursive|몫과 나머지의 원시 재귀성]]의 (2)에 의해, $\operatorname{code}$는 [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 원시 재귀 함수이므로 $e$도 그렇다. $\sigma_i$는 다음 규칙의 부호를 늘어놓은 것으로 한다. 여기서 $z$는 $\mathsf{B}_m$의 원소이다.
$$
\begin{aligned}
1 &\to 9\,\mathsf{d}\,5 \mid 3\,\mathsf{d}\,7, \\
3 &\to z\,3 \mid \varepsilon, \\
5 &\to \mathsf{a}\,5 \mid \mathsf{b}\,5 \mid \varepsilon, \\
7 &\to \mathsf{a}\,7\,\mathsf{b} \mid \varepsilon
\end{aligned}
$$
왼쪽은 $8$보다 작은 홀수이고, 오른쪽의 홀수는 $9$ 이하이며, 첫 규칙에 $9 = 1 + c$가 나오므로 조건이 맞는다. 앞 문제의 2에 의해 변수 $9$는 $h(L(g)) = L(g)$를 만든다. 변수 $3$, $5$, $7$은 차례로 $(\mathsf{B}_m)^*$, $\{\mathsf{a}, \mathsf{b}\}^{\star}$, $\{\mathsf{a}^n\mathsf{b}^n : n \ge 0\}$을 만든다. 이 셋에는 자기 자신만 되풀이하는 규칙과 빈 규칙뿐이라, 유도는 앞의 규칙을 몇 번 쓰고 빈 규칙으로 끝난다. 시작 변수 $1$의 규칙은 둘뿐이므로 [[splitting-a-derivation|유도를 나누기]]의 (3)에 의해 $L(T(g)) = L(g)'$이다.

**3.** [[universality-and-equivalence-problems-are-undecidable|전체 문제와 같음 문제는 결정할 수 없다]]의 (1)을 정지 집합 $\mathrm{K}$에 써서 $m$과 $f$를 얻고, 이 $m$으로 2의 $T$를 만든다. 1과 2에 의해 모든 $x$에서 다음 셋이 서로 같다.
$$
\begin{gathered}
x \notin \mathrm{K}, \quad L(f(x)) = (\mathsf{B}_m)^*, \\
T(f(x)) \in \mathrm{REG}
\end{gathered}
$$
$x$에서 값이 $T(f(x))$인 함수는 앞 문제의 1에 의해 원시 재귀 함수이므로 재귀 함수이고, $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $\mathrm{REG}$로 환원한다. [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 [[many-one-reduction|다대일 환원]]의 (4)에 의해 $\mathrm{REG}$는 계산 가능 열거 집합이 아니다. 결정가능 집합은 계산 가능 열거 집합이므로([[computably-enumerable-set|계산 가능 열거 집합]]의 (1)) 결정가능 집합도 아니다.
:::

:::exercise[글자가 둘뿐인 문법의 전체 문제]
수 $k$마다 다음과 같이 둔다.
$$
\begin{aligned}
\mathrm{ALL}_k = \{&g : \operatorname{CfgC}(g),\ (g)_1 = k, \\
&L(g) = (\mathsf{B}_k)^*\}
\end{aligned}
$$

1. $\mathrm{ALL}_0$이 결정가능 집합임을 보여라.
2. $m$이 수이고 $h : (\mathsf{B}_m)^* \to (\mathsf{B}_2)^*$가 $h(2i) = 0^i2$($0 \le i < m$)인 준동형이라 하자. $h$가 단사임을 보여라. 여기서 $0^i2$는 글자 $0$을 $i$번 쓰고 글자 $2$를 쓴 단어이다.
3. $\mathrm{ALL}_2$가 계산 가능 열거 집합이 아님을 보여라. $L$을 $h(L) \cup \bigl((\mathsf{B}_2)^* - h((\mathsf{B}_m)^*)\bigr)$로 바꾸는 것을 앞의 두 문제처럼 원시 재귀 함수로 만들어라.
:::

:::solution
**1.** $\mathsf{B}_0 = \emptyset$이므로 $(\mathsf{B}_0)^* = \{\varepsilon\}$이고, $(g)_1 = 0$이면 $L(g) \subseteq \{\varepsilon\}$이다. $\varepsilon$의 부호는 $0$이므로 $g \in \mathrm{ALL}_0$인 것은 정확히 $(g)_1 = 0$이고 $\operatorname{Gen}(g, 0)$일 때이다. [[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]의 (2)에 의해 이것은 원시 재귀 관계이므로 $\mathrm{ALL}_0$은 [[decidable-set-and-relation|결정가능 집합]]이다.

**2.** $h(w)$를 글자 $2$가 나올 때마다 끊으면 $0^{i_1}2, 0^{i_2}2, \dots, 0^{i_n}2$로 나뉘고, 끊는 방법은 단어 $h(w)$로 정해진다. $w = \langle 2i_1, \dots, 2i_n \rangle$이므로 $h(w)$에서 $w$를 되찾을 수 있다.

**3.** [[universality-and-equivalence-problems-are-undecidable|전체 문제와 같음 문제는 결정할 수 없다]]의 (1)을 정지 집합 $\mathrm{K}$에 써서 $m$과 $f$를 얻고, 이 $m$으로 $h$를 정한다. $R = (\mathsf{B}_2)^* - h((\mathsf{B}_m)^*)$라 하자. $(\mathsf{B}_m)^*$은 정규언어이므로 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 (4)와 정규언어의 여집합이 정규언어라는 것([[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3))에 의해 $R$는 정규언어이고, [[right-linear-grammars|오른쪽 선형 문법과 정규언어]]의 (3)에 의해 $R$를 만드는 $\mathsf{B}_2$ 위의 문법이 있다. 변수의 이름을 바꾸어 변수가 $3, 5, \dots, 2l + 1$($l \ge 1$)이고 시작 변수가 $3$이라고 해도 된다([[context-free-grammar|문맥자유문법]]의 (5)). $m$이 고정된 수이므로 이 문법도 $x$와 관계없이 고정된 것이다.

문제 '부호를 고쳐 다른 문법에 끼워 넣기'에서 $m' = 2$, $c = 2l + 2$로 두고, $e(z)$를 $z$가 홀수이면 $\operatorname{code}(z + c)$, 짝수이면
$$
\operatorname{app}(\operatorname{rep}(0, \operatorname{quo}(2, z)), 2)
$$
로 정한다. [[primitive-recursive-relation|원시 재귀 관계]]의 (5)(경우 나누기)와 [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 $e$는 원시 재귀 함수이고, $z = 2i$이면 $e(z)$는 $0^i2 = h(z)$의 부호이다. $\sigma_i$로는 규칙 $1 \to (1 + c)$와 $1 \to 3$, 그리고 $R$를 만드는 문법의 규칙의 부호를 쓴다. 왼쪽은 모두 $2l + 1$ 이하이므로 $c$보다 작고, $1 + c$는 첫 규칙에 나온다. 왼쪽이 $3$ 이상 $2l + 1$ 이하인 규칙은 $R$의 문법의 규칙뿐이다. 그 문제에 의해 $T$는 원시 재귀 함수이고, 변수 $1 + c$는 $h(L(g))$를, 변수 $3$은 $R$를 만들므로
$$
L(T(g)) = h(L(g)) \cup R
$$
이다.

$L(f(x)) = (\mathsf{B}_m)^*$이면 $L(T(f(x))) = (\mathsf{B}_2)^*$이다. 거꾸로 $w \in (\mathsf{B}_m)^* - L(f(x))$가 있으면, 2에 의해 $h(w) \notin h(L(f(x)))$이고 $h(w) \notin R$이므로 $h(w) \notin L(T(f(x)))$이다. 따라서 $x \notin \mathrm{K}$인 것은 정확히 $T(f(x)) \in \mathrm{ALL}_2$일 때이다. $x$에서 값이 $T(f(x))$인 함수는 재귀 함수이므로 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 $\mathrm{ALL}_2$로 환원되고, [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 [[many-one-reduction|다대일 환원]]의 (4)에 의해 $\mathrm{ALL}_2$는 계산 가능 열거 집합이 아니다.
:::
