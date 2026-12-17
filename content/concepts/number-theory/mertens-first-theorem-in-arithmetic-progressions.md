---
title: 등차수열의 메르텐스 제1 정리
title_en: Mertens' First Theorem in Arithmetic Progressions
aliases: [한 잉여류의 메르텐스 제1 정리, 등차수열 속 소수의 ln p/p 의 합, Mertens' first theorem for primes in a residue class, sum of log p over p in an arithmetic progression]
kind: theorem
field: number-theory
msc: ["11N13", "11N37"]
level: undergrad
summary: 자연수 q 와 q 와 서로소인 정수 a 에서, N 이하이고 법 q 로 a 와 합동인 소수 p 의 ln p/p 를 더한 합은 ln N 을 φ(q) 로 나눈 것과 q 에만 기대는 상수 C(q) 보다 덜 떨어져 있다. 한 잉여류 위의 폰 망골트 합을 지표로 나누어 쓴 등식에서 주 지표의 항은 ln x 에 가깝고, 나머지 항은 L(1, χ) ≠ 0 이므로 유계라는 것을 쓴다. 소수의 거듭제곱의 몫은 메르텐스 제1 정리와 Λ(n)/n 의 합의 어림으로 4 + ln 8 보다 작다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, floor-function, congruence-modulo-n, greatest-common-divisor, euler-phi-function, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, complex-number, complex-field, modulus-of-complex-number, prime-counting, von-mangoldt-function, mertens-first-theorem, dirichlet-character, dirichlet-l-value-at-one, von-mangoldt-sum-for-principal-character, von-mangoldt-sum-over-a-residue-class, l-value-is-nonzero]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:415385, rpvmasum; set.mm:415404, rplogsum; set.mm:413013, rplogsumlem2"
    checked: original
    note: "출처의 rpvmasum(415385)은 법 N 으로 A 와 합동인 n ≤ x 위의 Λ(n)/n 의 합에 φ(N) 을 곱하고 log x 를 뺀 것이 O(1) 이라는 정리이고, rplogsum(415404)은 같은 것을 소수 p ≡ A 위의 log p/p 의 합으로 진술한다. 두 주석은 Shapiro 의 책의 Equation 9.4.3 이라 적는다. rplogsumlem2(413013, 주석 Equation 9.2.14)는 n ≤ A 에서 (Λ(n) − [n 이 소수이면 log n, 아니면 0])/n 의 합이 2 이하라는 보조정리이다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목의 (1)이 rpvmasum, (3)이 rplogsum 에 해당하고, (2)는 rplogsumlem2 와 같은 자리이다. 이 항목은 (2)의 소수가 아닌 항의 합을 rplogsumlem2 의 한계 2 대신 Λ(n)/n 의 합의 어림과 메르텐스 제1 정리의 차로 4 + ln 8 보다 작다고 어림한다. 출처는 O(1) 로만 진술하고, 상수 C(q) 는 이 사이트가 정한 것이다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/PrimesInAP.lean:185, summable_residueClass_non_primes_div"
    checked: original
    note: "출처의 summable_residueClass_non_primes_div(185)는 한 잉여류에 제한한 Λ(n)/n 을 소수가 아닌 n 에서만 남긴 급수가 수렴한다는 보조정리이고, 주석은 이것이 잉여류 위의 폰 망골트 함수의 결과를 등차수열 속의 소수에 대한 결과로 옮기는 데 쓰인다고 적는다. 이 항목의 (2)가 같은 역할을 유한 합의 부등식으로 한다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:340–353 (p.18)"
    checked: original
    note: "출처(main.tex:340–353, p.18)는 log L(s, χ) 를 소수 위의 급수로 쓴 등식에 χ(m) 의 켤레를 곱해 모든 지표 위에서 더하고 직교 관계로 잉여류를 골라내어, 그 합이 φ(k) 에 m 과 합동인 소수 q 위의 1/q^s 의 합을 곱한 것과 O(1) 만큼 다르다고 적는다. 이 항목은 같은 골라내기를 s = 1 의 유한 합 Λ(n)/n 위에서 하고, log L(s, χ) 대신 4단원과 6단원의 폰 망골트 합의 어림을 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 구간 (M, M^2] 의 어림과 무한집합 논법을 따라가 보고 q = 4 의 최대 차와 C(1) 을 다시 계산, set.mm dchrisumn0 주석을 원문으로"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $a$는 $\gcd(a, q) = 1$인 정수이다. $\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], 합동은 [[congruence-modulo-n|합동]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 한 잉여류 위의 합 $\sum_{1 \le n \le x,\ n \equiv a \pmod q} \Lambda(n)/n$은 [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 것이고, $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다. 유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**한 잉여류의 소수 위의 합.** 실수 $x$에서 $\{p \in \operatorname{Pr}(x) : p \equiv a \pmod q\}$는 유한집합 $\operatorname{Pr}(x)$의 부분집합이므로 유한집합이다. 소수 $p$마다 실수 $f(p)$가 정해져 있을 때 그 위의 $f(p)$의 합을
$$
\sum_{\substack{p \le x \\ p \equiv a \pmod q}} f(p)
$$
로 쓴다. 첨자 $p$는 늘 소수 위를 움직인다. 이 집합은 공집합일 수 있고, 그때 합은 $0$이다.

**상수 $C(q)$.** [[l-value-is-nonzero|주 지표가 아닌 모든 지표에서 L(1, χ) ≠ 0]]의 (1)에 의해 $\chi \ne \chi_0$이면 $|L(1, \chi)| > 0$이다. 그래서
$$
\begin{aligned}
C(q) = {}& 4 + \ln 8 + \frac{2 + \ln 4 + \ln q}{\varphi(q)} \\
&+ \sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \Bigl( \frac{2 + 2\varphi(q)}{|L(1, \chi)|} \\
&\qquad + 4 \Bigr)
\end{aligned}
$$
로 둘 수 있다. 마지막 합은 유한집합 $\mathfrak{X}_q - \{\chi_0\}$ 위의 실수의 합이고, $q = 1$이나 $q = 2$이면 그 집합이 공집합이라 $0$이다. $C(q)$는 $q$에만 기대고 $a$에 기대지 않으며, $C(q) > 4 + \ln 8 > 0$이다. 이 강의에서 $C(q)$는 이 수를 가리킨다.

다음이 성립한다.

1. (한 잉여류 위의 폰 망골트 합) $x \ge 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl| \sum_{\substack{1 \le n \le x \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n} - \frac{\ln x}{\varphi(q)} \Bigr| \\
   &\quad \le C(q) - 4 - \ln 8
   \end{aligned}
   $$
   이다.
2. (소수의 거듭제곱의 몫) $N \ge 2$인 모든 정수 $N$에서
   $$
   \begin{aligned}
   0 &\le \sum_{\substack{1 \le n \le N \\ n \equiv a \pmod q}} \frac{\Lambda(n)}{n} \\
   &\quad - \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{\ln p}{p} < 4 + \ln 8
   \end{aligned}
   $$
   이다.
3. (**등차수열의 메르텐스 제1 정리**) $N \ge 2$인 모든 정수 $N$에서
   $$
   \Bigl| \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{\ln p}{p} - \frac{\ln N}{\varphi(q)} \Bigr| < C(q)
   $$
   이다.
:::

:::english
Let $q$ be a natural number and $a$ an integer with $\gcd(a, q) = 1$. For real $x$, sums $\sum_{p \le x,\ p \equiv a \pmod q} f(p)$ run over the finite set of primes $p \le x$ with $p \equiv a \pmod q$. Put
$$
\begin{aligned}
C(q) = {}& 4 + \ln 8 + \frac{2 + \ln 4 + \ln q}{\varphi(q)} \\
&+ \sum_{\chi \ne \chi_0} \Bigl( \frac{2 + 2\varphi(q)}{|L(1, \chi)|} + 4 \Bigr),
\end{aligned}
$$
which is defined because $L(1, \chi) \ne 0$ for $\chi \ne \chi_0$; it depends only on $q$, and $C(q) > 4 + \ln 8 > 0$.

1. For every real $x \ge 1$, $\bigl|\sum_{n \le x,\ n \equiv a} \Lambda(n)/n - \ln x/\varphi(q)\bigr| \le C(q) - 4 - \ln 8$.
2. For every integer $N \ge 2$, $0 \le \sum_{n \le N,\ n \equiv a} \Lambda(n)/n - \sum_{p \le N,\ p \equiv a} \ln p/p < 4 + \ln 8$.
3. (**Mertens' first theorem in arithmetic progressions**) For every integer $N \ge 2$, $\bigl|\sum_{p \le N,\ p \equiv a \pmod q} \ln p/p - \ln N/\varphi(q)\bigr| < C(q)$.
:::

## 직관

[[mertens-first-theorem|메르텐스의 제1 정리]]는 $N$ 이하의 모든 소수 위의 $\ln p/p$의 합이 $\ln N$과 상수만큼만 다르다고 말합니다. 이 항목은 그 합을 법 $q$의 잉여류마다 나누면, $q$와 서로소인 $\varphi(q)$개의 잉여류가 저마다 $\ln N$의 $1/\varphi(q)$씩을 공평하게 나누어 갖는다고 말합니다.

공평하게 나누어진다는 것은 지표에서 옵니다. 5단원에서 본 대로 한 잉여류 위의 합에 $\varphi(q)$를 곱하면 모든 지표 $\chi$에서 $\overline{\chi(a)}\, S_\chi(x)$를 더한 것이 됩니다. 주 지표의 항은 $\ln x$에 가깝고, 이것은 $a$와 상관이 없습니다. 주 지표가 아닌 지표의 항은 6단원에서 $L(1, \chi) \ne 0$임을 보였으므로 $x$와 상관없는 상수로 눌립니다. 그래서 $a$가 무엇이든 $\varphi(q)$ 곱한 합은 $\ln x$에 상수를 더한 것입니다.

## 증명

:::idea
(1)은 한 잉여류 위의 합을 지표로 쓴 등식의 실수부에서, 주 지표의 항과 나머지 항을 따로 어림합니다. (2)는 잉여류 위의 소수가 아닌 항이 모든 소수가 아닌 항의 일부라는 것과, 그 전체가 $\Lambda(n)/n$의 합에서 $\ln p/p$의 합을 뺀 것이라는 것을 씁니다. (3)은 둘을 합칩니다.
:::

:::proof
아래에서 $\varphi = \varphi(q)$로 쓴다. $\varphi$는 자연수이므로 $\varphi > 0$이다. $q \ge 1$이므로 [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $\ln q \ge \ln 1 = 0$이고, $\ln 4 > 0$이다.

**1의 증명.** $\Sigma_a = \sum_{1 \le n \le x,\ n \equiv a \pmod q} \Lambda(n)/n$으로 둔다. [[von-mangoldt-sum-over-a-residue-class|한 잉여류 위의 폰 망골트 합]]의 (2)에 의해
$$
\begin{aligned}
&\varphi\, \Sigma_a - \ln x \\
&\quad = \bigl(\operatorname{Re} S_{\chi_0}(x) - \ln x\bigr) \\
&\qquad + \sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \operatorname{Re}\bigl(\overline{\chi(a)}\, S_\chi(x)\bigr)
\end{aligned}
$$
이다. 첫째 괄호는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)의 (i)에 의해 $-2 - \ln q$ 이상 $2 + \ln 4$ 이하이므로, [[absolute-value|절댓값]]의 (7)에 의해 그 절댓값은 $2 + \ln 4 + \ln q$ 이하이다. 둘째 합의 절댓값은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iii), (ii)와 한 잉여류 위의 폰 망골트 합의 (3)에 의해
$$
\sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \bigl|S_\chi(x)\bigr|
$$
이하이고, 주 지표가 아닌 모든 지표에서 L(1, χ) ≠ 0 의 (3)과 유한집합 위의 합의 (4)의 (ii)에 의해
$$
\sum_{\chi \in \mathfrak{X}_q - \{\chi_0\}} \Bigl( \frac{2\varphi(1 + \varphi)}{|L(1, \chi)|} + 4\varphi \Bigr)
$$
이하이다. [[triangle-inequality|삼각부등식]]의 (1)로 두 어림을 더하고 $\varphi$로 나누면, 유한집합 위의 합의 (4)의 (i)에 의해 마지막 합을 $\varphi$로 나눈 것은 $\sum_{\chi \ne \chi_0} \bigl((2 + 2\varphi)/|L(1, \chi)| + 4\bigr)$이므로
$$
\Bigl| \Sigma_a - \frac{\ln x}{\varphi} \Bigr| \le C(q) - 4 - \ln 8
$$
이다.

**2의 증명.** $I = \{1, \dots, N\}$, $P = \operatorname{Pr}(N)$, $R = \{n \in I : n \equiv a \pmod q\}$로 두고, $I$ 위에서 $f(n) = \Lambda(n)/n$으로 둔다. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (iii)에 의해 $P \subseteq I$이다. [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 $f \ge 0$이고, (1)의 (i)에 의해 소수 $p$에서 $f(p) = \ln p/p$이다. $R$은 한 잉여류 위의 폰 망골트 합의 정의의 집합이고, $R \cap P = \{p \in \operatorname{Pr}(N) : p \equiv a \pmod q\}$이다.

유한집합 위의 합의 (5)의 (ii)를 $R$과 그 부분집합 $R \cap P$에 쓰면
$$
\begin{aligned}
&\sum_{n \in R} f(n) - \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{\ln p}{p} \\
&\quad = \sum_{n \in R - P} f(n)
\end{aligned}
$$
이다. 오른쪽은 유한집합 위의 합의 (4)의 (ii)에 의해 $0$ 이상이다. $R - P \subseteq I - P$이고 $f \ge 0$이므로 (5)의 (iii)에 의해 오른쪽은 $\sum_{n \in I - P} f(n)$ 이하이다. 다시 (5)의 (ii)와 (2)의 (i)에 의해
$$
\sum_{n \in I - P} f(n) = \sum_{n=1}^{N} \frac{\Lambda(n)}{n} - \sum_{p \le N} \frac{\ln p}{p}
$$
이다. 주 지표의 폰 망골트 합의 (1)을 $x = N$에 쓰면 첫째 합은 $\ln N + 2 + \ln 4$ 이하이고, [[mertens-first-theorem|메르텐스의 제1 정리]]의 (3)에 의해 둘째 합은 $\ln N - 2 - \ln 2$보다 크다. 따라서 차는 $4 + \ln 4 + \ln 2$보다 작고, [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\ln 4 + \ln 2 = \ln 8$이다.

**3의 증명.** $\Pi_a = \sum_{p \le N,\ p \equiv a \pmod q} \ln p/p$로 두고 $\Sigma_a$를 $x = N$의 것이라 하자. 그러면
$$
\begin{aligned}
\Pi_a - \frac{\ln N}{\varphi} &= \Bigl(\Sigma_a - \frac{\ln N}{\varphi}\Bigr) \\
&\quad - (\Sigma_a - \Pi_a)
\end{aligned}
$$
이다. (1)과 (2)에 의해 첫째 괄호는 $-(C(q) - 4 - \ln 8)$ 이상 $C(q) - 4 - \ln 8$ 이하이고, 둘째 괄호는 $0$ 이상 $4 + \ln 8$ 미만이다. 따라서 왼쪽은 $C(q) - 4 - \ln 8 \le C(q)$ 이하이고 $-C(q)$보다 크다. $C(q) - 4 - \ln 8 < C(q)$이므로 절댓값의 (7)에 의해 왼쪽의 절댓값은 $C(q)$보다 작다. $\blacksquare$
:::

## 예시와 반례

:::example[q = 1 이면 메르텐스의 제1 정리이다]
$q = 1$이면 $\varphi(1) = 1$이고 모든 정수가 법 $1$로 합동이므로, (3)의 합은 $\sum_{p \le N} \ln p/p$입니다. $\mathfrak{X}_1 = \{\chi_0\}$이므로 $C(1) = 4 + \ln 8 + 2 + \ln 4 = 6 + \ln 32 \approx 9.47$이고, (3)은 $|\sum_{p \le N} \ln p/p - \ln N| < C(1)$을 말합니다. 메르텐스의 제1 정리의 (4)는 같은 차가 $3$보다 작다고 하므로, 이 항목의 상수는 $q = 1$에서 그보다 약합니다. 이 항목은 여러 지표의 어림을 하나로 묶느라 상수를 아끼지 않았습니다.
:::

:::example[법 4 의 두 잉여류]
$q = 4$이면 $\varphi(4) = 2$이고, 프로그램으로 $2 \le N \le 3000$을 모두 계산하면 $a = 1$과 $a = 3$의 두 합은 모두 $\tfrac12 \ln N$과 $1.2$ 미만으로 다릅니다. 법 $4$의 지표는 둘이고 주 지표가 아닌 것은 $L(1, \chi) = \pi/4$인 하나이므로([[l-value-of-character-mod-4|법 4 의 L(1, χ)]])
$$
\begin{aligned}
C(4) = {}& 4 + \ln 8 + \frac{2 + \ln 4 + \ln 4}{2} \\
&+ \frac{6}{\pi/4} + 4 \approx 20.1
\end{aligned}
$$
입니다.
:::

:::counterexample[gcd(a, q) ≠ 1 이면 성립하지 않는다]
$q = 4$, $a = 2$이면 $p \equiv 2 \pmod 4$인 소수는 $2$뿐이므로 (3)의 합은 $N \ge 2$에서 늘 $\ln 2/2$입니다. 그런데 $\tfrac12 \ln N$은 위로 유계가 아니므로([[laws-of-logarithm|로그의 법칙]]의 (5)) 차는 어떤 상수로도 누를 수 없습니다. 증명에서 $\gcd(a, q) = 1$은 한 잉여류 위의 폰 망골트 합의 (2)를 쓸 때 필요합니다.
:::

## 확인 질문

:::check[(2)의 가운데 차에는 어떤 $n$의 항이 들어갑니까?]
$N$ 이하이고 법 $q$로 $a$와 합동인 자연수 가운데 소수가 아닌 것의 $\Lambda(n)/n$입니다. 폰 망골트 함수의 (1)의 (ii)에 의해 그 가운데 $0$이 아닌 것은 $p^k$($k \ge 2$) 꼴의 수뿐입니다. 예컨대 $q = 4$, $a = 1$이면 $9 = 3^2$, $25 = 5^2$, $49 = 7^2$ 등이 들어갑니다.
:::
