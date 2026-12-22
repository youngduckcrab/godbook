---
title: p진수체는 유리수체의 완비화이다
title_en: The p-adic Numbers Are the Completion of the Rationals
aliases: [p진수체의 완비성, 정수로 하는 p진수의 어림, completeness of Q_p, density of Q in Q_p]
kind: theorem
field: number-theory
msc: ["11S99", "13J10"]
level: undergrad
summary: p진수체는 p진 절댓값으로 완비이다. 절댓값이 1 이하인 p진수는 법 pⁿ 마다 하나뿐인 0 이상 pⁿ 미만의 정수로 p⁻ⁿ 이내까지 어림할 수 있고, 그래서 유리수가 p진수체에서 조밀하다. 따라서 p진수체는 p진 절댓값을 준 유리수체의 완비화이며, 이런 완비화는 본질적으로 하나뿐이다. 유리수가 아닌 p진수가 있다.
requires: [function, recursion-theorem, injective-surjective-bijective, prime-number, well-ordering-principle, archimedean-property, power-of-a-real-number, real-power, congruence-modulo-n, residues-modulo-n, metric-space, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, complete-metric-space, ring-homomorphism, absolute-value-on-a-field, continuity-of-field-operations, non-archimedean-absolute-value, p-adic-absolute-value, metric-completion, completion-of-a-field-with-absolute-value, rationals-are-not-p-adically-complete, compatible-residue-sequences, p-adic-numbers]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.4절 Completeness, Proposition 1.2 와 증명 (p.7)"
    checked: original
    note: "출처의 명제는 ℚ_p 가 완비이고 ℚ 가 ℚ_p 에서 조밀하다는 것이다. 완비성의 증명은 코시 수열이 유계이므로 상수를 곱해 p진 정수의 수열로 바꾼 뒤, 자릿수마다 그 수열이 언젠가부터 일정하다는 것을 보이고 그 일정한 자릿수를 모아 극한을 만든다. 이 항목의 (1)의 증명은 같은 길이고, 자릿수 대신 맞물린 열의 성분을 쓰며 성분마다 가장 작은 번호를 써서 정한다. 조밀성의 증명은 p진 전개를 앞의 n 자리에서 자른 정수가 원래의 수로 수렴한다는 것이고, (2)의 (i)과 (ii)의 어림과 같은 정수를 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Theorem 14.2.3 (p.147); 14.2.1절 p-adic Numbers 의 첫 문단 (p.148)과 The 10-adic Numbers 소절 (p.151)"
    checked: original
    note: "출처는 ℚ_p 를 p진 거리에 관한 ℚ 의 완비화로 정의하고, 맞물린 원소들로 만든 환의 분수체와 같다는 것을 증명 없이 적는다. (3)이 이것이다. 하나뿐이라는 것은 Theorem 14.2.3 의 마지막 문장을 이 경우에 쓴 것이다. p.151 은 1/7 을 10 의 거듭제곱을 법으로 줄여 가며 10진 전개를 얻는다. 예시 '1/7 의 2진 정수 어림'이 같은 분수를 2 의 거듭제곱으로 줄이는 계산이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절, Completeness 소절의 정리 [ℚ_p is complete], tex/calculus/p-adic.tex:464–468; Definition 소절의 급수에 관한 문단, 394–399"
    checked: original
    note: "출처의 정리는 ℚ_p 가 ℚ 의 완비화라는 것이고 증명은 없다. 394–399행은 p진 정수와 그 전개의 앞 n 자리의 합의 차가 pⁿ 으로 나누어떨어지므로 부분합이 그 수로 수렴한다고 적는다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicNumbers.lean:693 (rat_dense'), :764 (complete'), :827 (rat_dense), :1040 (CompleteSpace)"
    checked: original
    note: "차례로 유리수의 조밀성, 완비성, 실수 값의 절댓값으로 쓴 조밀성, 거리공간으로서의 완비성이다. 출처의 완비성 증명은 코시 수열의 항마다 가까운 유리수를 하나씩 골라(:713 의 limSeq) 유리수의 코시 수열로 바꾼다. 이 항목은 유리수를 고르지 않고 성분으로 극한을 만든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 그 $p$진 절댓값 $|\cdot|_p$, 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$는 [[p-adic-numbers|p진수체]]의 것이고, $\mathbb{Q}_p$의 원소가 올 자리에 쓴 유리수 $r$는 그 항목의 약속대로 $j_p(r)$를 뜻한다. 완비는 [[complete-metric-space|완비 거리공간]], 체의 완비화는 [[completion-of-a-field-with-absolute-value|절댓값을 갖는 체의 완비화]]의 것이다. 아래에서 $x \in \mathbb{Q}_p$이다.

1. (완비성) $\mathbb{Q}_p$는 $|\cdot|_p$로 완비이다.
2. (유리수로 어림하기)
   - (i) $|x|_p \le 1$이고 $n$이 $0$ 이상인 정수이면, $|x - a|_p \le p^{-n}$이고 $0 \le a < p^n$인 정수 $a$가 정확히 하나 있다. 정수 $b$에 대하여 $|x - b|_p \le p^{-n}$인 것은 정확히 $b \equiv a \pmod{p^n}$일 때이다.
   - (ii) $|x|_p \le 1$이고 자연수 $n$마다 (i)의 정수를 $a_n$이라 하면, 모든 $n$에서 $a_{n+1} \equiv a_n \pmod{p^n}$이고 $(a_n)$은 $\mathbb{Q}_p$에서 $x$로 수렴한다.
   - (iii) 모든 $p$진수 $x$와 $0$ 이상인 정수 $n$에 대하여 $|x - p^{-k}a|_p \le p^{-n}$인 정수 $a$와 $k \ge 0$이 있다. 따라서 $j_p(\mathbb{Q})$는 $\mathbb{Q}_p$에서 조밀하다.
3. (완비화) $(\mathbb{Q}_p, j_p)$는 $(\mathbb{Q}, |\cdot|_p)$의 완비화이다. $(L, j)$도 $(\mathbb{Q}, |\cdot|_p)$의 완비화이면, $F \circ j_p = j$인 연속 사상 $F : \mathbb{Q}_p \to L$이 정확히 하나 있고, 이 $F$는 환 동형사상이며 모든 $x \in \mathbb{Q}_p$에서 $|F(x)|_L = |x|_p$이다.
4. (유리수가 아닌 $p$진수) $n$번째 항이 $\sum_{k=1}^{n} p^{k^2}$인 수열은 $\mathbb{Q}_p$에서 수렴하고 그 극한은 유리수가 아니다. 곧 $j_p : \mathbb{Q} \to \mathbb{Q}_p$는 전사가 아니다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ of $p$-adic numbers, its $p$-adic absolute value $|\cdot|_p$ and the ring homomorphism $j_p : \mathbb{Q} \to \mathbb{Q}_p$ are as in the entry on the field of $p$-adic numbers, and a rational number $r$ written where an element of $\mathbb{Q}_p$ is expected means $j_p(r)$, by the convention of that entry. Completeness is as in the entry on complete metric spaces, and completions of fields are as in the entry on completions of fields with an absolute value. Below, $x \in \mathbb{Q}_p$.

1. (Completeness) $\mathbb{Q}_p$ is complete with respect to $|\cdot|_p$.
2. (Approximation by rational numbers)
   - (i) If $|x|_p \le 1$ and $n$ is a nonnegative integer, there is exactly one integer $a$ with $|x - a|_p \le p^{-n}$ and $0 \le a < p^n$. For an integer $b$ we have $|x - b|_p \le p^{-n}$ exactly when $b \equiv a \pmod{p^n}$.
   - (ii) If $|x|_p \le 1$ and $a_n$ denotes the integer of (i) for each natural number $n$, then $a_{n+1} \equiv a_n \pmod{p^n}$ for every $n$, and $(a_n)$ converges to $x$ in $\mathbb{Q}_p$.
   - (iii) For every $p$-adic number $x$ and every nonnegative integer $n$ there are integers $a$ and $k \ge 0$ with $|x - p^{-k}a|_p \le p^{-n}$. Hence $j_p(\mathbb{Q})$ is dense in $\mathbb{Q}_p$.
3. (Completion) $(\mathbb{Q}_p, j_p)$ is a completion of $(\mathbb{Q}, |\cdot|_p)$. If $(L, j)$ is also a completion of $(\mathbb{Q}, |\cdot|_p)$, there is exactly one continuous map $F : \mathbb{Q}_p \to L$ with $F \circ j_p = j$; this $F$ is a ring isomorphism, and $|F(x)|_L = |x|_p$ for every $x \in \mathbb{Q}_p$.
4. (A $p$-adic number that is not rational) The sequence with $n$th term $\sum_{k=1}^{n} p^{k^2}$ converges in $\mathbb{Q}_p$, and its limit is not a rational number. In other words, $j_p : \mathbb{Q} \to \mathbb{Q}_p$ is not surjective.
:::

## 직관

$\mathbb{Q}_p$를 만들 때 거리는 쓰지 않았습니다. 법 $p$, 법 $p^2$, 법 $p^3$에서의 정보를 모으고 $p$로 나누는 것을 허락했을 뿐입니다. 이 정리는 그렇게 만든 체가 유리수의 $p$진 구멍을 꼭 맞게 메운 것과 같다고 말합니다.

구멍이 없는 까닭은 $p$진 코시 수열의 모습에 있습니다. $p$진 정수들의 코시 수열이 있으면 항들은 언젠가부터 법 $p$에서 모두 같고, 더 뒤로 가면 법 $p^2$에서 모두 같습니다. 법 $p^n$마다 안정된 값을 적으면 앞뒤가 맞는 목록이 되고, 그 목록이 바로 $\mathbb{Q}_p$의 원소입니다. 수열이 가리키던 것이 처음부터 $\mathbb{Q}_p$ 안에 있었던 것입니다.

(2)는 쓸데없이 더한 원소가 없다는 뜻입니다. 절댓값이 $1$ 이하인 $p$진수는 법 $p^n$에서의 값을 정수로 적는 것만으로 $p^{-n}$ 이내까지 맞힐 수 있습니다. 실수를 소수로 어림할 때는 소수 첫째 자리, 둘째 자리로 내려가며 정밀해지지만, 여기서는 $p$의 자리, $p^2$의 자리로 올라가며 정밀해집니다.

(3)이 있으므로 어떤 책이 $\mathbb{Q}_p$를 코시 수열로 만들고 어떤 책이 맞물린 열로 만들어도 같은 것을 말합니다.

## 증명

:::idea
코시 수열에 $p$의 거듭제곱을 곱해 모든 항을 맞물린 열의 환 $\mathsf{S}_p$로 옮긴다. 성분마다 언젠가부터 일정하므로, 일정해진 성분을 모아 극한이 될 열을 만든다. 조밀성은 성분을 대표하는 정수에서 나온다.
:::

:::hint
두 원소가 $p^{-n}$ 이내로 가까운 것은 $n$번째 성분이 같은 것과 같은 말이다([[p-adic-numbers|p진수체]]의 (4)의 (ii)).
:::

:::hint
자연수 $N$마다 "그 번호부터 $N$번째 성분이 변하지 않는다"는 번호 가운데 가장 작은 것을 $M(N)$이라 하자. $M(N) \le M(N+1)$이다.
:::

:::proof
$\mathsf{S}_p$, 성분 $z(n)$, 동치류 $[a]_m$, $\theta$는 [[compatible-residue-sequences|맞물린 잉여류의 열]]의 것이고, $\iota : \mathsf{S}_p \to \mathbb{Q}_p$는 [[p-adic-numbers|p진수체]]의 단사인 환 준동형이다. 자연수 $n$에서 $p^n \ge 2^n > n$이므로 $p^{-n} < 1/n$이고, [[archimedean-property]]의 (3)에 의해 모든 양수 $\varepsilon$에 대하여 $p^{-n} < \varepsilon$인 자연수 $n$이 있다.

**(1)의 증명.** $(x_m)$이 $\mathbb{Q}_p$의 코시 수열이라 하자. [[continuity-of-field-operations|절댓값과 극한]]의 (6)의 (i)에 의해 모든 $m$에서 $|x_m|_p \le B$인 실수 $B$가 있고, $p^k > k \ge B$인 자연수 $k$가 있다. 모든 $m$에서 $|p^k x_m|_p = p^{-k}|x_m|_p \le 1$이므로 [[p-adic-numbers|p진수체]]의 (4)의 (i)과 $\iota$의 단사성에 의해 $\iota(z_m) = p^k x_m$인 $z_m \in \mathsf{S}_p$가 정확히 하나 있다. $|\iota(z_m) - \iota(z_l)|_p = p^{-k}|x_m - x_l|_p$이므로 $(\iota(z_m))$도 코시 수열이다.

*번호 $M(N)$.* 자연수 $N$에 대하여, $m, l \ge M$인 모든 자연수 $m$, $l$에서 $|\iota(z_m) - \iota(z_l)|_p \le p^{-N}$인 자연수 $M$이 있다. [[p-adic-numbers|p진수체]]의 (4)의 (ii)에 의해 이 조건은 "$M$ 이상인 모든 번호 $m$, $l$에서 $z_m(N) = z_l(N)$이다"와 같다. 그런 $M$ 가운데 가장 작은 것을 $M(N)$이라 하자([[well-ordering-principle|정렬 원리]]의 (2)). $z_m(N+1) = z_l(N+1)$이면 $z_m(N) = z_l(N)$이므로([[compatible-residue-sequences|맞물린 잉여류의 열]]의 (1)의 (ii)) $M(N+1)$은 $N$에 대한 조건도 만족하고, 따라서 $M(N) \le M(N+1)$이다.

*극한이 될 원소.* $z(N) = z_{M(N)}(N)$으로 정하자. $N$마다 하나로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $z$는 $\mathbb{N}$ 위의 함수이고 $z(N) \in \mathbb{Z}_{p^N}$이다. $M(N) \le M(N+1)$이므로
$$
\begin{aligned}
z(N+1) &= z_{M(N+1)}(N+1) \\
&\subseteq z_{M(N+1)}(N) \\
&= z_{M(N)}(N) = z(N)
\end{aligned}
$$
이다. 따라서 $z \in \mathsf{S}_p$이다. $m \ge M(N)$이면 $z_m(N) = z_{M(N)}(N) = z(N)$이므로 [[p-adic-numbers|p진수체]]의 (4)의 (ii)에 의해 $|\iota(z_m) - \iota(z)|_p \le p^{-N}$이다. $N$은 아무 자연수이므로 $(\iota(z_m))$은 $\iota(z)$로 수렴하고, $|x_m - p^{-k}\iota(z)|_p = p^k\,|\iota(z_m) - \iota(z)|_p$이므로 $(x_m)$은 $p^{-k}\iota(z)$로 수렴한다.

**(2)의 증명.** (i) $n = 0$이면 $0 \le a < 1$인 정수는 $0$뿐이고 $|x - 0|_p \le 1 = p^0$이다. 모든 정수 $b$에서 $|x - b|_p \le \max\{|x|_p, |b|_p\} \le 1$이고 $b \equiv 0 \pmod 1$이므로 둘째 문장도 성립한다. $n \ge 1$이라 하자. $x = \iota(z)$인 $z \in \mathsf{S}_p$가 있다. 정수 $b$를 $\mathbb{Q}_p$의 원소로 읽은 것은 $\iota(\theta(b))$이므로, $|x - b|_p \le p^{-n}$인 것은 정확히 $z(n) = [b]_{p^n}$일 때이다. $z(n)$은 $\mathbb{Z}_{p^n}$의 원소이므로 [[residues-modulo-n|법 n에 대한 나머지]]의 (3)에 의해 $z(n) = [a]_{p^n}$이고 $0 \le a < p^n$인 정수 $a$가 정확히 하나 있다. $[b]_{p^n} = [a]_{p^n}$인 것은 정확히 $b \equiv a \pmod{p^n}$일 때이다.

(ii) $|x - a_{n+1}|_p \le p^{-(n+1)} \le p^{-n}$이므로 (i)의 둘째 문장에 의해 $a_{n+1} \equiv a_n \pmod{p^n}$이다. $|x - a_n|_p \le p^{-n} < 1/n$이므로 $(a_n)$은 $x$로 수렴한다.

(iii) (1)의 증명에서처럼 $|p^k x|_p \le 1$인 자연수 $k$가 있다. $p^k x$와 $n + k$에 (i)을 쓰면 $|p^k x - a|_p \le p^{-(n+k)}$인 정수 $a$가 있고
$$
\begin{aligned}
|x - p^{-k}a|_p &= p^k\,|p^k x - a|_p \\
&\le p^{-n}
\end{aligned}
$$
이다. $p^{-k}a$는 유리수이다. 모든 $r > 0$에 대하여 $p^{-n} < r$인 자연수 $n$이 있으므로 [[metric-completion]]의 (2)에 의해 $j_p(\mathbb{Q})$는 조밀하다.

**(3)의 증명.** 완비화의 조건 (i)은 (1)이고 조건 (iii)은 (2)의 (iii)이다. 조건 (ii)는 [[p-adic-numbers|p진수체]]의 (5)의 (i)과 (iii)이다. 둘째 문장은 [[completion-of-a-field-with-absolute-value|절댓값을 갖는 체의 완비화]]의 (3)의 (ii)와 (iii)이다.

**(4)의 증명.** (3)과 [[rationals-are-not-p-adically-complete|유리수체는 p진 거리로 완비가 아니다]]의 (2)에서 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[1/7 의 2진 정수 어림]
$p = 2$이고 $x = \dfrac{1}{7}$이라 합시다. $|x|_2 = 1$이고 $\left|\dfrac{1}{7} - a\right|_2 = |1 - 7a|_2$이므로 $a_n$은 $7a \equiv 1 \pmod{2^n}$이고 $0 \le a < 2^n$인 정수입니다. 처음 여섯은
$$
1,\ 3,\ 7,\ 7,\ 23,\ 55
$$
입니다. $7 \cdot 55 = 385 = 6 \cdot 64 + 1$로 마지막 것을 확인할 수 있습니다. 보통 거리로는 $\dfrac{1}{7}$에서 멀어지지만 $2$진 거리로는 $\dfrac{1}{7}$에 다가갑니다. $a_3 = a_4 = 7$이고 $1 - 49 = -48$이므로 $7$과 $\dfrac{1}{7}$ 사이의 $2$진 거리는 $\dfrac{1}{16}$입니다.
:::

:::example[유리수가 아닌 2진수의 정수 어림]
$p = 2$일 때 (4)의 극한을 $x$라 합시다. 모든 항이 정수이므로 $|x|_2 \le 1$이고, $\sum_{k=1}^{n} 2^{k^2}$과 $x$ 사이의 거리는 $2^{-(n+1)^2}$입니다. 그래서 $a_1 = 0$, $a_2 = a_3 = a_4 = 2$이고, $a_5$부터 $a_9$까지는 $18$, $a_{10}$은 $530$입니다. 값이 바뀌는 번호의 간격이 점점 벌어집니다.
:::

:::counterexample[절댓값이 1 보다 큰 p진수는 정수로 어림할 수 없다]
(2)의 (i)에서 $|x|_p \le 1$이라는 가정은 뺄 수 없습니다. $|x|_p > 1$이면 모든 정수 $b$에서 $|b|_p \le 1 < |x|_p$이므로 $|x - b|_p = |x|_p > 1$입니다([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)). 예를 들어 $\dfrac{1}{p}$과 정수 사이의 거리는 늘 $p$입니다. (2)의 (iii)에서 $p^{-k}$을 허락한 것은 이 때문입니다.
:::

## 확인 질문

:::check[2진수 2/3 의 정수 어림 a₁ 부터 a₅ 까지는?]
$3a \equiv 2 \pmod{2^n}$이고 $0 \le a < 2^n$인 정수를 찾습니다. 차례로 $0$, $2$, $6$, $6$, $22$입니다. $3 \cdot 22 = 66 = 2 \cdot 32 + 2$로 확인할 수 있습니다. 앞의 것이 뒤의 것을 법 $2^n$으로 줄인 것이라는 점도 확인해 봅시다. $22 \equiv 6 \pmod{16}$이고 $6 \equiv 2 \pmod 4$입니다.
:::

:::check[유리수의 수열이 p진 거리로 유리수 r 에 수렴할 때, ℚ_p 에서는 다른 곳으로 수렴할 수 있는가?]
없습니다. $j_p$가 거리를 보존하므로 그 수열은 $\mathbb{Q}_p$에서도 $r$로 수렴하고([[metric-completion]]의 (1)의 (iii)), 거리공간에서 수열의 극한은 하나뿐입니다. $\mathbb{Q}_p$로 옮겨서 새로 생기는 것은 $\mathbb{Q}$에서 극한이 없던 코시 수열의 극한입니다.
:::
