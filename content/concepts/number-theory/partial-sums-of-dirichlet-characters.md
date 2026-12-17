---
title: 디리클레 지표의 부분합
title_en: Partial Sums of Dirichlet Characters
aliases: [디리클레 지표의 구간합, 디리클레 지표의 부분합은 유계, 지표의 부분합 어림, partial sums of a Dirichlet character, bounded partial sums of Dirichlet characters]
kind: theorem
field: number-theory
msc: ["11A25", "11L40"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 의 값을 연속한 q 개의 정수에서 더하면, 시작점이 음수여도, χ 가 주 지표일 때 φ(q) 이고 아니면 0 이다. q 개보다 적은 연속한 정수에서의 합은 어느 지표에서나 절댓값이 φ(q) 이하이다. 따라서 주 지표가 아닌 χ 는 연속한 정수의 어느 구간에서 더해도 합의 절댓값이 φ(q) 이하이다.
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, pigeonhole-principle, division-theorem, greatest-common-divisor, euler-phi-function, congruence-modulo-n, congruence-arithmetic, coprime-to-modulus, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, complex-field, modulus-of-complex-number, complex-finite-sum, linearity-and-order-of-finite-sums, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, dirichlet-character, products-and-conjugates-of-dirichlet-characters, orthogonality-of-dirichlet-characters]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:406719, dchrsum2; set.mm:413296, dchrisumlem1; set.mm:413624, dchrisum"
    checked: original
    note: "출처 dchrsum2(set.mm:406719)는 단원 전체 U 에 걸친 지표 X 의 값의 합이 X 가 주 지표이면 φ(n), 아니면 0 이라는 것이다. 단원이 아닌 잉여류에서 값이 0 이므로, 연속한 q 개의 정수에서 더한 이 항목의 (2)와 같은 값이다. 출처의 dchrisumlem1(set.mm:413296)은 주 지표가 아닌 X 에서, u 가 0 이상 N 미만인 모든 u 에 대해 0 부터 u − 1 까지의 합 |Σ_{n∈0..^u} X(L(n))| 이 실수 R 이하라는 가정(dchrisum.10, set.mm:413292–413293)으로부터, 0 이상인 모든 정수 U 에서 |Σ_{n∈0..^U} X(L(n))| ≤ R 을 끌어낸다. 그 증명은 dchrsum 으로 한 주기의 합이 0 이라는 것과 fzosplit, modfzo 로 범위를 나누는 것을 쓴다. 이 항목의 (2)와 (4)의 증명과 같은 길이다. dchrisum(set.mm:413624)의 증명은 그런 R 을 유한 범위 0..^N 위의 최댓값(fimaxre3)으로 잡고 상수를 밝히지 않는다. 이 항목의 상수 φ(q)와 (3)의 개수 셈, 음의 시작점을 다루는 것은 이 사이트가 정한 것이다. 주석은 dchrisumlem1 을 Shapiro 의 Lemma 9.4.1(p. 377)의 보조정리로 적는다. Shapiro 의 번호와 쪽은 set.mm 의 주석이 적는 것이고 이 항목은 그 책으로 확인하지 않았다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부분합 상수의 경계 경우와 지표표의 수치 확인"
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]], 합동은 [[congruence-modulo-n|합동]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**구간 위의 합.** $M$, $K$가 $M - 1 \le K$인 정수이고 $f : \mathbb{Z} \to \mathbb{C}$가 함수이면 $\sum_{n=M}^{K} f(n)$은 덧셈군 $(\mathbb{C}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. 그 항목의 약속대로 시작 번호 $M$은 음수여도 되고, $K = M - 1$이면 빈 합 $0$이다.

다음이 성립한다. 아래에서 $\chi \in \mathfrak{X}_q$이다.

1. (복소수의 유한 합과의 일치) $M \ge 1$이면 위의 $\sum_{n=M}^{K} f(n)$은 [[complex-finite-sum|복소수의 유한 합]]의 $\sum_{n=M}^{K} f(n)$과 같다.
2. (연속한 $q$개의 정수) 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\sum_{n=N+1}^{N+q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0) \end{cases}
   \end{aligned}
   $$
   이다.
3. ($q$개보다 적은 연속한 정수) $M$, $K$가 $M - 1 \le K \le M + q - 2$인 정수이면, 곧 합의 항이 $q$개보다 적으면
   $$
   \Bigl|\sum_{n=M}^{K} \chi(n)\Bigr| \le \varphi(q)
   $$
   이다.
4. (주 지표가 아닌 지표의 부분합) $\chi \ne \chi_0$이면 $M - 1 \le K$인 모든 정수 $M$, $K$에서
   $$
   \Bigl|\sum_{n=M}^{K} \chi(n)\Bigr| \le \varphi(q)
   $$
   이다. 특히 모든 자연수 $N$에서 $\bigl|\sum_{n=1}^{N} \chi(n)\bigr| \le \varphi(q)$이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, the principal character $\chi_0$ and the numbered facts about them are those of the entry on Dirichlet characters; $\varphi$, congruence, $\iota$ and the modulus are those of the corresponding entries.

**Sums over intervals.** For integers $M$, $K$ with $M - 1 \le K$ and a function $f : \mathbb{Z} \to \mathbb{C}$, $\sum_{n=M}^{K} f(n)$ is the finite sum in the additive group $(\mathbb{C}, +)$ from the entry on finite sums in a ring. As agreed there, the starting index $M$ may be negative, and for $K = M - 1$ the sum is the empty sum $0$.

The following hold for $\chi \in \mathfrak{X}_q$.

1. (Agreement with finite sums of complex numbers) If $M \ge 1$, the sum above equals the finite sum $\sum_{n=M}^{K} f(n)$ of complex numbers.
2. ($q$ consecutive integers) For every integer $N$,
   $$
   \begin{aligned}
   &\sum_{n=N+1}^{N+q} \chi(n) \\
   &\quad = \begin{cases} \iota(\varphi(q)) & (\chi = \chi_0), \\ 0 & (\chi \ne \chi_0). \end{cases}
   \end{aligned}
   $$
3. (Fewer than $q$ consecutive integers) If $M$, $K$ are integers with $M - 1 \le K \le M + q - 2$, that is, the sum has fewer than $q$ terms, then
   $$
   \Bigl|\sum_{n=M}^{K} \chi(n)\Bigr| \le \varphi(q).
   $$
4. (Partial sums of a non-principal character) If $\chi \ne \chi_0$, then for all integers $M$, $K$ with $M - 1 \le K$,
   $$
   \Bigl|\sum_{n=M}^{K} \chi(n)\Bigr| \le \varphi(q).
   $$
   In particular $\bigl|\sum_{n=1}^{N} \chi(n)\bigr| \le \varphi(q)$ for every natural number $N$.
:::

## 직관

연속한 $q$개의 정수는 법 $q$의 잉여류를 하나씩 지나므로, 디리클레 지표의 값을 그 위에서 더한 것은 시작점에 상관없이 늘 같습니다. 주 지표가 아니면 그 값이 $0$입니다. 그래서 긴 구간의 합을 앞에서부터 $q$개씩 묶으면 묶음마다 $0$이 되고, 마지막에 $q$개가 채 안 되는 조각만 남습니다.

남은 조각에서는 서로 다른 두 정수가 법 $q$로 합동이 아닙니다. 차가 $q$보다 작기 때문입니다. 그 가운데 $q$와 서로소인 것에서만 지표의 값이 $0$이 아니고 절댓값이 $1$이므로, 합의 절댓값은 그런 정수의 개수 이하이고, 그 개수는 $U(q)$의 원소의 개수 $\varphi(q)$를 넘지 못합니다.

이 상수는 구간의 길이와 위치에 상관없습니다. 뒤에서 지표를 곱한 급수가 수렴한다는 것과 그 꼬리의 크기를 어림할 때 쓰는 것이 바로 이 "부분합이 고르게 유계"라는 사실입니다.

## 증명

:::idea
(2)는 음의 시작점을 $q$의 배수만큼 옮겨 $0$ 이상으로 만든 뒤 [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)을 씁니다. (3)은 $q$와 서로소인 항만 남겨 그 개수를 $U(q)$로의 단사로 셉니다. (4)는 구간의 길이를 $q$로 나눈 몫만큼 (2)의 묶음을 떼고 나머지에 (3)을 씁니다.
:::

:::hint
- 환의 유한 합은 시작 번호가 음수여도 쪼개기와 첨자 옮기기를 할 수 있습니다([[finite-sums-in-a-ring|환의 유한 합]]의 (4), (5)).
- $n$과 $n - tq$는 법 $q$로 합동이므로 디리클레 지표의 값이 같습니다.
- $q$개보다 적은 연속한 정수 가운데 서로 다른 둘은 법 $q$로 합동이 아닙니다.
:::

:::proof
[[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 정수 $b$, $c$에서 $[b] = [c]$인 것은 정확히 $b \equiv c \pmod q$일 때이고, [[group-of-units-modulo-n|법 n 의 단원군]]의 (1)에 의해 정수 $b$에서 $[b] \in U(q)$인 것은 정확히 $\gcd(b, q) = 1$일 때이다.

**1의 증명.** $M \ge 1$이라 하고 $I = \{n \in \mathbb{Z} : M \le n \le K\}$, $L = K - M + 1$로 두자. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)에 의해 $I$는 원소가 $L$개인 유한집합이고 $\sum_{x \in I} f(x)$는 환의 유한 합 $\sum_{n=M}^{K} f(n)$과 같다. $j$에 $M - 1 + j$를 대응시키는 함수 $h : \{1, \dots, L\} \to I$는 전단사이므로 같은 항목의 (2)의 (iii)에 의해 $\sum_{x \in I} f(x)$는 복소수의 유한 합 $\sum_{j=1}^{L} f(M - 1 + j)$와 같다. $M - 1 \ge 0$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (3)의 첨자 옮기기($r = M - 1$)에 의해 이것은 복소수의 유한 합 $\sum_{n=M}^{K} f(n)$이다.

**2의 증명.** $t = |N|$로 두면 $t \ge 0$이고 $q \ge 1$이므로 $tq \ge t$이고, $N' = N + tq \ge N + |N| \ge 0$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (5)의 첨자 옮기기($tq$만큼)에 의해
$$
\sum_{n=N+1}^{N+q} \chi(n) = \sum_{n=N'+1}^{N'+q} \chi(n - tq)
$$
이다. 각 $n$에서 $n - (n - tq) = tq$이므로 $n - tq \equiv n \pmod q$이고, [[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (ii)에 의해 $\chi(n - tq) = \chi(n)$이다. 환의 유한 합의 (3)에 의해 오른쪽은 $\sum_{n=N'+1}^{N'+q} \chi(n)$이고, $N' + 1 \ge 1$이므로 (1)에 의해 이것은 복소수의 유한 합이다. $N' \ge 0$이므로 [[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]의 (1)($M = N'$)에 의해 이 합은 $\chi = \chi_0$이면 $\iota(\varphi(q))$, 아니면 $0$이다.

**3의 증명.** $I = \{n \in \mathbb{Z} : M \le n \le K\}$, $I_U = \{n \in I : \gcd(n, q) = 1\}$로 두자. 아벨군 값의 유한집합 위의 합의 (2)의 (i)에 의해 $I$는 유한집합이고 $\sum_{n=M}^{K} \chi(n) = \sum_{x \in I} \chi(x)$이다. $I - I_U$의 원소 $x$에서는 디리클레 지표의 (2)의 (iii)에 의해 $\chi(x) = 0$이므로, 같은 항목의 (7)의 (iii)에 의해 $\sum_{x \in I} \chi(x) = \sum_{x \in I_U} \chi(x)$이다. $I_U$는 유한집합 $I$의 부분집합이므로 유한집합이다. $m = |I_U|$로 두고 $h : \{1, \dots, m\} \to I_U$를 나열이라 하면, 같은 항목의 (2)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
\Bigl|\sum_{x \in I_U} \chi(x)\Bigr| &= \Bigl|\sum_{k=1}^{m} \chi(h(k))\Bigr| \\
&\le \sum_{k=1}^{m} |\chi(h(k))|
\end{aligned}
$$
이다. 각 $h(k)$는 $q$와 서로소이므로 디리클레 지표의 (3)에 의해 $|\chi(h(k))| = 1$이고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 오른쪽은 $m$이다.

남은 것은 $m \le \varphi(q)$이다. $n \in I_U$에 $[n]$을 대응시키는 함수 $\rho : I_U \to U(q)$를 생각하자. 값이 $U(q)$에 드는 것은 위에서 본 대로이다. $n, n' \in I_U$이고 $[n] = [n']$이면 $n \equiv n' \pmod q$이고, [[congruence-arithmetic|합동식의 계산]]의 (4)에 의해 $n - M \equiv n' - M \pmod q$이다. $K \le M + q - 2$이므로 두 수 $n - M$, $n' - M$은 $0$ 이상 $q - 2$ 이하, 따라서 $q - 1$ 이하이고, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 같다. 곧 $n = n'$이고 $\rho$는 단사이다. [[group-of-units-modulo-n|법 n 의 단원군]]의 (5)에 의해 $U(q)$는 원소가 $\varphi(q)$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $m \le \varphi(q)$이다.

**4의 증명.** $L = K - M + 1$로 두면 $L \ge 0$이다. [[division-theorem|나눗셈 정리]]에 의해 $L = cq + r$이고 $0 \le r < q$인 정수 $c$, $r$이 있다. $c \le -1$이면 $L \le -q + r < 0$이므로 $c \ge 0$이다.

먼저 $0 \le j \le c$인 모든 정수 $j$에서 $\sum_{n=M}^{M+jq-1} \chi(n) = 0$임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 빈 합이다. $j < c$에서 성립하면, 환의 유한 합의 (4)에 의해 $M + jq - 1$에서 쪼개어
$$
\begin{aligned}
\sum_{n=M}^{M+(j+1)q-1} \chi(n) &= \sum_{n=M}^{M+jq-1} \chi(n) \\
&\quad + \sum_{n=M+jq}^{M+jq+q-1} \chi(n)
\end{aligned}
$$
이고, 첫째 합은 귀납 가정에 의해 $0$, 둘째 합은 $\chi \ne \chi_0$이므로 (2)($N = M + jq - 1$)에 의해 $0$이다.

$M - 1 \le M + cq - 1 \le K$이므로 환의 유한 합의 (4)에 의해
$$
\begin{aligned}
\sum_{n=M}^{K} \chi(n) &= \sum_{n=M}^{M+cq-1} \chi(n) \\
&\quad + \sum_{n=M+cq}^{K} \chi(n)
\end{aligned}
$$
이고, 첫째 합은 방금 보인 대로 $0$이다. 둘째 합의 범위는 $K - (M + cq) + 1 = r < q$개의 정수이므로 $K \le (M + cq) + q - 2$이고, (3)에 의해 그 절댓값은 $\varphi(q)$ 이하이다. $M = 1$, $K = N$이면 (1)에 의해 이 합은 복소수의 유한 합 $\sum_{n=1}^{N} \chi(n)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 의 지표 하나의 부분합]
[[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 예 '법 5 의 지표 하나와 그 켤레'의 지표 $\chi$, 곧 $n = 1, 2, 3, 4, 5$에서 값이 $1, i, -i, -1, 0$인 지표를 보자. $\sum_{n=1}^{N}\chi(n)$은 $N = 1, 2, 3, 4, 5$에서 $1$, $1 + i$, $1$, $0$, $0$이고, 그 뒤로는 이 다섯 값이 되풀이됩니다. 절댓값은 가장 큰 것이 $|1 + i| = \sqrt{2}$이고 (4)의 상수 $\varphi(5) = 4$보다 작습니다. 음의 시작점에서도 같습니다. $n = -2, -1, 0, 1, 2$에서 값은 $\chi(3) = -i$, $\chi(4) = -1$, $\chi(5) = 0$, $1$, $i$이고 그 합은 (2)대로 $0$입니다.
:::

:::counterexample[주 지표의 부분합은 유계가 아니다]
(4)는 $\chi \ne \chi_0$일 때만 말합니다. 주 지표에서는 (2)에 의해 연속한 $q$개의 정수마다 합이 $\iota(\varphi(q))$이므로, (4)의 증명처럼 $q$개씩 묶으면 자연수 $c$에서 $\sum_{n=1}^{cq}\chi_0(n) = \iota(c\,\varphi(q))$입니다. $\varphi(q) \ge 1$이므로 이 값의 절댓값 $c\,\varphi(q)$는 $c$를 키우면 어떤 실수보다도 커집니다. 법 $1$이면 $\chi_0$의 값이 모두 $1$이어서 $\sum_{n=1}^{N}\chi_0(n) = N$입니다.
:::

## 확인 질문

:::check[$q = 1$이면 (3)과 (4)는 무엇을 말하는가?]
$q = 1$이면 (3)의 조건 $K \le M - 1$과 $M - 1 \le K$에서 $K = M - 1$, 곧 빈 합뿐이고 $|0| \le 1 = \varphi(1)$입니다. [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\mathfrak{X}_1 = \{\chi_0\}$이므로 (4)의 가정 $\chi \ne \chi_0$을 만족하는 지표가 없고, (4)는 아무것도 말하지 않습니다.
:::

:::check[법 3 의 주 지표가 아닌 지표 $\chi$에서 $\sum_{n=-4}^{3}\chi(n)$은 무엇인가?]
$\chi$는 $3$으로 나눈 나머지가 $1$인 정수에서 $1$, $2$인 정수에서 $-1$, $0$인 정수에서 $0$입니다. $n = -4, -3, \dots, 3$에서 값은 $-1, 0, 1, -1, 0, 1, -1, 0$이고 합은 $-1$입니다. 항이 $8$개이므로 (4)의 증명대로 $8 = 2 \cdot 3 + 2$로 나누면 앞의 두 묶음의 합이 $0$이고, 남는 두 항 $n = 2, 3$의 합이 $-1 + 0 = -1$입니다. 절댓값 $1$은 $\varphi(3) = 2$ 이하입니다.
:::
