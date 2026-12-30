---
title: 굿스타인의 정리
title_en: "Goodstein's Theorem"
aliases: [굿스타인 수열, 굿스타인 정리, Goodstein sequence, Goodstein's theorem]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "유전적 표현의 밑을 하나씩 키우고 1 을 빼는 일을 되풀이하는 굿스타인 수열은 처음에 아무리 빨리 커지더라도 언젠가 0 이 된다는 것을, 각 항에 붙인 ε₀ 보다 작은 서수가 줄어든다는 사실로 증명한다."
requires: [hereditary-base-representation, epsilon-zero, order-type-in-a-hartogs-set, self-pairing-set, well-ordered-set, recursion-theorem, mathematical-induction]
sources:
  - ref: rathjen-goodstein-revisited
    loc: "2절 Cantor normal forms, Definition 2.4, Theorem 2.5, p.7"
    checked: original
    note: "출처의 정의와 정리에 해당하고 증명의 줄기도 같다. 출처는 밑의 함수를 줄지 않는 함수로 두고, 밑이 하나씩 커지는 경우를 특별한 굿스타인 수열이라 부른다. 역사 절의 연도와 증명되지 않는다는 결과의 서술도 이 자리의 것이다."
  - ref: afp-ordinals-goodstein-hydra
    loc: "goodstein, goodstein_step, goodsteins_theorem, Goodstein_Sequence.thy:532, 536, 563"
    checked: original
    note: "출처는 밑이 2 에서 시작해 하나씩 커지는 수열만 다룬다. 이 항목의 (2)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정수 $b \ge 2$, $d \ge b$에 대한 함수 $S_{b,d}$와 $T_b$는 [[hereditary-base-representation|유전적 b진 표현]]의 것이다. $S_{b,d}(n)$은 $n$의 밑 $b$에서의 유전적 표현에서 밑을 $d$로 바꾼 정수이다. $T_b$의 값은 [[self-pairing-set|짝지을 수 있는 집합]] $\mathbb{N}$의 서수로 본다.

$f$를 $0$ 이상인 정수마다 정수를 하나씩 주는 함수로서 $f(0) \ge 2$이고 모든 $k \ge 0$에서 $f(k) \le f(k+1)$인 것이라 하고, $m \ge 0$을 정수라 하자. [[recursion-theorem|재귀 정리]]로 $0$ 이상인 정수 $g_0, g_1, g_2, \dots$을 $g_0 = m$과
$$
\begin{aligned}
&g_{k+1} \\
&= \begin{cases}
S_{f(k), f(k+1)}(g_k) - 1 & (g_k > 0) \\
0 & (g_k = 0)
\end{cases}
\end{aligned}
$$
으로 정한다. 이것을 $m$에서 시작하는 밑 $f$의 **굿스타인 수열**(Goodstein sequence)이라 한다. $f(k) = k + 2$일 때, 곧 밑이 $2, 3, 4, \dots$으로 커질 때는 "밑 $f$의"를 뺀다. 다음이 성립한다.

1. (서수가 줄어든다) $\alpha_k = T_{f(k)}(g_k)$라 하면 $\alpha_k \prec \varepsilon_0$이고, $g_k > 0$이면 $\alpha_{k+1} \prec \alpha_k$이다.
2. (굿스타인의 정리) $g_K = 0$인 정수 $K \ge 0$이 있다. 모든 $k \ge K$에서 $g_k = 0$이다. 특히 모든 정수 $m \ge 0$에서 $m$에서 시작하는 굿스타인 수열은 언젠가 $0$이 된다.
:::

:::english
For integers $b \ge 2$, $d \ge b$ the functions $S_{b,d}$ and $T_b$ are those of the entry on hereditary base-$b$ representation. The integer $S_{b,d}(n)$ is obtained from the hereditary representation of $n$ in base $b$ by changing the base to $d$. The values of $T_b$ are taken as ordinals of the self-pairing set $\mathbb{N}$.

Let $f$ be a function assigning an integer to each integer $\ge 0$, with $f(0) \ge 2$ and $f(k) \le f(k+1)$ for all $k \ge 0$, and let $m \ge 0$ be an integer. By the recursion theorem, define integers $g_0, g_1, g_2, \dots \ge 0$ by $g_0 = m$ and
$$
\begin{aligned}
&g_{k+1} \\
&= \begin{cases}
S_{f(k), f(k+1)}(g_k) - 1 & (g_k > 0) \\
0 & (g_k = 0).
\end{cases}
\end{aligned}
$$
This is called the **Goodstein sequence** with bases $f$ starting at $m$. When $f(k) = k + 2$, that is, when the bases are $2, 3, 4, \dots$, we omit "with bases $f$". The following hold.

1. (The ordinals decrease) With $\alpha_k = T_{f(k)}(g_k)$ we have $\alpha_k \prec \varepsilon_0$, and $\alpha_{k+1} \prec \alpha_k$ if $g_k > 0$.
2. (Goodstein's theorem) There is an integer $K \ge 0$ with $g_K = 0$. For all $k \ge K$ we have $g_k = 0$. In particular, for every integer $m \ge 0$ the Goodstein sequence starting at $m$ eventually becomes $0$.
:::

## 직관

$4$에서 시작해 봅시다. $4 = 2^2$의 밑 $2$를 모두 $3$으로 바꾸면 $3^3 = 27$이고 $1$을 빼면 $26$입니다. $26 = 3^2 \cdot 2 + 3 \cdot 2 + 2$의 $3$을 $4$로 바꾸고 $1$을 빼면 $41$, 다음은 $60$, $83$, $109$입니다. 계속 커지기만 하는 것처럼 보입니다.

밑을 바꾸는 일은 수를 크게 만들 수 있지만 식의 모양은 그대로 둡니다. $1$을 빼는 일은 수를 조금만 줄이지만 식의 모양을 바꿉니다. 모양을 재는 자가 밑을 $\omega$로 바꾼 서수입니다. 위의 수열에서 서수는 $\omega^\omega$에서 $\omega^2 \cdot 2 + \omega \cdot 2 + 2$로, 다시 $\omega^2 \cdot 2 + \omega \cdot 2 + 1$로 줄어듭니다. 밑을 바꿀 때는 움직이지 않고 $1$을 뺄 때마다 줄어들므로 무한히 이어질 수 없습니다.

밑을 얼마나 빨리 키우든 증명은 같습니다. 진술에서 밑의 함수 $f$를 아무것이나 허락한 까닭입니다.

## 증명

:::idea
$g_k$의 밑 $f(k)$를 $\omega$로 바꾼 서수 $\alpha_k$를 봅니다. 밑을 키워도 서수는 그대로이고 $1$을 빼면 작아집니다. 서수의 집합에는 최소 원소가 있습니다.
:::

:::hint
$g_k > 0$일 때 $T_{f(k+1)}\bigl(S_{f(k), f(k+1)}(g_k)\bigr)$은 무엇과 같습니까?
:::

:::proof
"유전 (n)"은 [[hereditary-base-representation|유전적 b진 표현]]의 번호이다.

**수열이 정해진다는 것.** 모든 $k$에서 $2 \le f(k) \le f(k+1)$이므로 $S_{f(k), f(k+1)}$이 정해지고, $n \ge 1$이면 유전 (5)에 의해 $S_{f(k), f(k+1)}(n) \ge n \ge 1$이므로 $1$을 뺀 값이 $0$ 이상이다. 따라서 [[recursion-theorem|재귀 정리]]를 $k + 1$번째 항이 $g_k$인 함수에 쓸 수 있다.

**1의 증명.** $\alpha_k \prec \varepsilon_0$은 유전 (4)이다. $g_k > 0$이라 하고 $s = S_{f(k), f(k+1)}(g_k)$라 하면 $g_{k+1} = s - 1 < s$이다. 유전 (4)에 의해 $T_{f(k+1)}$이 순서를 엄격하게 지키고, 유전 (5)에 의해 $T_{f(k+1)}(s) = T_{f(k)}(g_k)$이므로
$$
\begin{aligned}
\alpha_{k+1} &= T_{f(k+1)}(s - 1) \\
&\prec T_{f(k+1)}(s) = \alpha_k
\end{aligned}
$$
이다.

**2의 증명.** $\{\alpha_k : k \ge 0\}$은 $H(\mathbb{N})$의 공집합이 아닌 부분집합이고 $H(\mathbb{N})$은 [[well-ordered-set|정렬집합]]이므로([[order-type-in-a-hartogs-set|순서형과 서수]]) 최소 원소 $\alpha_K$가 있다. $g_K > 0$이면 (1)에 의해 $\alpha_{K+1} \prec \alpha_K$가 되어 모순이다. 따라서 $g_K = 0$이다. $g_k = 0$이면 정의에 의해 $g_{k+1} = 0$이므로 [[mathematical-induction|귀납법]]에 의해 모든 $k \ge K$에서 $g_k = 0$이다. $f(k) = k + 2$는 조건을 만족하므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[$0$, $1$, $2$, $3$에서 시작하는 굿스타인 수열]
처음으로 $0$이 되는 곳까지 적으면 다음과 같습니다.

- $m = 0$: $0$
- $m = 1$: $1, 0$
- $m = 2$: $2, 2, 1, 0$
- $m = 3$: $3, 3, 3, 2, 1, 0$

$m = 3$을 따라가 봅시다. $3 = 2 + 1$의 밑을 $3$으로 바꾸고 $1$을 빼면 $3 + 1 - 1 = 3$이고, 이번에는 $3$이 밑과 같으므로 다음 밑 $4$로 바꾸고 $1$을 빼면 $3$입니다. 이제 $3$은 밑 $4$보다 작아서 밑을 바꾸어도 그대로이고, 한 번에 $1$씩 줄어듭니다. 서수는 $\omega + 1, \omega, 3, 2, 1, 0$입니다.
:::

:::example[$4$에서 시작하면]
$g_0$부터 차례로 $4$, $26$, $41$, $60$, $83$, $109$, $139$, $173$, $211$, $253$으로 커집니다. 언제 $0$이 되는지 계산할 수 있습니다. 밑이 $B$일 때의 값이 $B \cdot c$ 꼴로 끝나면($1 \le c < B$), 다음 밑 $B + 1$에서 $1$을 뺀 끝부분은 $(B + 1)(c - 1) + B$이고, 그 뒤로는 일의 자리가 하나씩 줄어 밑 $2B + 1$에서 끝부분이 $(2B + 1)(c - 1)$이 됩니다. 곧 "$B$의 자리"의 계수를 하나 줄이는 동안 $B + 1$이 두 배가 됩니다.

- 밑 $3$: $3^2 \cdot 2 + 3 \cdot 2 + 2$. 일의 자리가 없어지는 밑 $5$에서 $5^2 \cdot 2 + 5 \cdot 2$입니다.
- $B$의 자리의 계수 $2$를 하나씩 줄이면 밑 $11$에서 $11^2 \cdot 2 + 11$, 밑 $23$에서 $23^2 \cdot 2$입니다.
- 밑 $24$에서 $24^2 + 24 \cdot 23 + 23$이고, 밑 $47$에서 $47^2 + 47 \cdot 23$입니다.
- 계수 $23$을 없애면 $B + 1 = 48 \cdot 2^{23} = 3 \cdot 2^{27}$인 밑 $B$에서 $B^2$입니다. $N = 3 \cdot 2^{27} = 402653184$라 하면 다음 밑이 $N$이고 값은 $N^2 - 1 = N(N - 1) + (N - 1)$입니다.
- 일의 자리를 없애면 밑 $2N - 1$에서 $(2N - 1)(N - 1)$입니다. 계수 $N - 1$을 없애면 $B + 1 = 2N \cdot 2^{N-1} = N \cdot 2^N$인 밑 $B$에서 처음으로 $0$이 됩니다.

$g_k$의 밑은 $k + 2$이므로 처음으로 $g_k = 0$인 $k$는
$$
\begin{aligned}
N \cdot 2^N - 3 &= 3 \cdot 2^{27 + 402653184} - 3 \\
&= 3 \cdot 2^{402653211} - 3
\end{aligned}
$$
입니다. 정리는 $0$이 되는 곳이 있다고 말하지만 가까이 있다고는 말하지 않습니다.
:::

:::example[밑을 더 빨리 키우거나 그대로 두면]
$f(k) = 2k + 2$이고 $m = 3$이면 $3, 4, 5, 4, 3, 2, 1, 0$입니다. 밑을 늘 $2$로 두면 밑을 바꾸는 일이 아무 일도 하지 않으므로 $m = 5$에서 $5, 4, 3, 2, 1, 0$입니다. 어느 쪽이든 (2)의 정리에 들어갑니다.
:::

:::counterexample[$1$을 빼지 않으면]
$1$을 빼지 않고 밑만 바꾸면 $4 = 2^2$, $3^3$, $4^4$, …이 되어 $0$이 되지 않습니다. 서수는 언제나 $\omega^\omega$입니다. 수열을 멈추게 하는 것은 $1$을 빼는 일입니다.
:::

## 역사와 맥락

출처(M. Rathjen, *Goodstein's theorem revisited*, 7쪽)는 이 정리를 굿스타인(R. L. Goodstein)의 1944년 결과로 적습니다. 이어서 밑이 하나씩 커지는 경우의 정리는 페아노 산술의 언어로 적을 수 있는데, 커비(L. Kirby)와 패리스(J. Paris)가 1982년에 그것이 페아노 산술에서 증명되지 않는다는 것을 보였다고 적습니다. 이 사이트는 그 결과를 증명하지 않습니다. 위의 증명은 자연수에 관한 문장을 서수를 써서 증명한 것입니다.

## 확인 질문

:::check[$m = 2$에서 시작하는 수열의 서수 $\alpha_0, \alpha_1, \alpha_2, \alpha_3$은?]
수열은 $2, 2, 1, 0$이고 밑은 $2, 3, 4, 5$입니다. $T_2(2) = \omega$이고 $T_3(2) = 2$, $T_4(1) = 1$, $T_5(0) = 0$이므로 $\omega, 2, 1, 0$입니다. 정수로는 처음 두 항이 같지만 서수는 줄어들었습니다.
:::

:::check[수열의 어떤 항이 그때의 밑보다 작아지면 그 뒤는 어떻게 되는가?]
밑을 바꾸어도 값이 그대로이므로 한 번에 $1$씩 줄어 $0$이 됩니다. $g_k < f(k)$이면 $g_{k + g_k} = 0$입니다.
:::
