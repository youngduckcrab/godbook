---
title: 디리클레 정리
title_en: Dirichlet's Theorem on Primes in Arithmetic Progressions
aliases: [등차수열 속의 소수에 관한 디리클레 정리, 등차수열에는 소수가 무한히 많다, Dirichlet's theorem, infinitely many primes in an arithmetic progression]
kind: theorem
field: number-theory
msc: ["11N13"]
level: undergrad
summary: 자연수 q 와 q 와 서로소인 정수 a 에서, 법 q 로 a 와 합동인 소수는 무한히 많다. 더 자세히 모든 실수 y 보다 큰 그런 소수가 있고, 그런 소수의 역수의 N 까지의 합은 위로 유계가 아니다. 등차수열의 메르텐스 제1 정리에서 ln p/p 의 합이 ln N/φ(q) 처럼 자라므로 새 소수가 계속 나오고, N 에서 N² 까지의 소수의 역수의 합이 1/(4φ(q)) 이상이 되는 N 부터 그 구간을 거듭 제곱하며 더한다.
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, mathematical-induction, proof-by-contradiction, congruence-modulo-n, greatest-common-divisor, euler-phi-function, natural-logarithm, laws-of-logarithm, finite-set, sum-over-a-finite-set, sequence, convergent-sequence-is-bounded, prime-number, prime-counting, set-of-primes-is-infinite, sum-of-prime-reciprocals-diverges, mertens-first-theorem-in-arithmetic-progressions]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:415483, dirith; set.mm:415453, dirith2"
    checked: original
    note: "출처의 dirith(415483)는 자연수 N, 정수 A, gcd(A, N) = 1 이면 N 이 p − A 를 나누는 소수 p 의 집합이 ℕ 과 대등하다는 정리이고, 주석은 Shapiro 의 책의 Theorem 9.4.1 이라 적으며 이것이 Metamath 100 의 48번 증명이라 적는다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. dirith2(415453)는 같은 결론을 법 N 의 가역원 A 의 잉여류 T 에 대해 'Prime ∩ T ≈ ℕ' 으로 적은 것이고, 증명은 rplogsum 과 log 가 O(1) 이 아니라는 것(logno1)을 쓴다. 이 항목의 (1), (2)는 같은 길로 등차수열의 메르텐스 제1 정리에서 얻는다. 출처의 결론 '대등하다'는 이 항목의 (2) '무한집합이다'보다 강한 꼴이다(가산 무한)."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/PrimesInAP.lean:435, infinite_setOfPred_prime_and_eq_mod; 447, forall_exists_prime_gt_and_eq_mod; 455, forall_exists_prime_gt_and_zmodEq; 383, not_summable_residueClass_prime_div"
    checked: original
    note: "출처의 infinite_setOfPred_prime_and_eq_mod(435)는 a 가 ZMod q 의 가역원이면 (p : ZMod q) = a 인 소수 p 의 집합이 무한집합이라는 정리이고, forall_exists_prime_gt_and_eq_mod(447)와 forall_exists_prime_gt_and_zmodEq(455)는 모든 자연수 n 에 p > n 인 그런 소수가 있다는 꼴이다(뒤의 것은 정수 a 와 q ≠ 0, IsCoprime a q). 이 항목의 (2)와 (1)이 이들에 해당한다. 출처의 증명은 잉여류의 소수에 제한한 Λ(n)/n 의 급수가 수렴하지 않는다는 보조정리(383)를 쓰고, 그것은 L 급수의 연속과 해석적 연속에 기댄다(파일 머리 주석). 이 항목은 그 대신 유한 합의 어림을 쓴다."
  - ref: stein-elementary-number-theory
    loc: "1.2.4 소절 Primes of the Form ax + b, 첫머리와 Proposition 1.2.5 (p.13), Theorem 1.2.7 (p.14); 1.2.1 소절, Theorem 1.2.1 (p.11)"
    checked: original
    note: "출처 Theorem 1.2.7(p.14)은 gcd(a, b) = 1 인 정수 a, b 에서 ax + b 꼴의 소수가 무한히 많다고 진술하고, 증명은 이 책의 범위를 넘는다고 적는다. 이 항목은 공차를 자연수 q, 첫째 항을 a 로 쓴 꼴이다. 반례 'gcd(a, q) ≠ 1 이면 소수가 많아야 하나이다' 는 1.2.4 소절 첫머리(p.13)가 gcd(a, b) = 1 을 가정하는 까닭으로 2x + 2 = 2(x + 1) 의 예를 드는 것과 같은 발상이다. 확인 질문 '$q = 4$, $a = 3$에서 (1)이 $y = 100$에 대해 주는 소수 가운데 가장 작은 것은 무엇입니까?' 의 소수는 출처 Proposition 1.2.5(p.13)의 4x − 1 꼴의 소수와 같은 대상이고, 예시 'q = 1 이면 소수의 무한성과 역수합의 발산이다' 의 소수의 무한성은 출처 Theorem 1.2.1(p.11)이다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "제목, main.tex:26–27 (p.1); §. 10, main.tex:1256–1265 (p.21)"
    checked: original
    note: "출처의 제목은 첫째 항과 공차가 서로소인 모든 등차수열에 소수가 무한히 많다는 것이고, §. 10 의 끝(main.tex:1256–1265, p.21)은 등식의 왼쪽이 ϱ → 0 에서 끝없이 커지므로 Σ 1/q^{1+ϱ} 가 항을 무한히 많이 가져야 하고, 곧 k 와 서로소인 m 에서 kμ + m 꼴의 소수 q 가 무한히 많다고 결론짓는다. 이 항목은 같은 결론을 s = 1 의 유한 합으로 얻는다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, main.tex:229 (p.14)"
    checked: original
    note: "출처(main.tex:229, p.14)는 오일러의 증명이 Σ 1/q 의 발산으로 소수의 무한성을 보이듯이, 디리클레 정리의 증명들은 m 과 합동인 소수 q 위의 Σ 1/q 가 발산한다는 것을 보여 그런 소수가 무한히 많음을 보인다고 적는다. 이 항목의 (4)가 그 발산을 부분합이 위로 유계가 아니라는 꼴로 진술한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 구간 (M, M^2] 의 어림과 무한집합 논법을 따라가 보고 q = 4 의 최대 차와 C(1) 을 다시 계산, set.mm dchrisumn0 주석을 원문으로"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $a$는 $\gcd(a, q) = 1$인 정수이다. 소수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 무한집합은 [[finite-set|유한집합]], 수열과 그 수렴은 [[sequence|수열]]의 것이다. 한 잉여류의 소수 위의 합 $\sum_{p \le x,\ p \equiv a \pmod q}$와 상수 $C(q)$는 [[mertens-first-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제1 정리]]의 것이다. 자연수 $N$마다 실수
$$
s_N = \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p}
$$
가 정해지므로 $N$번째 항이 $s_N$인 수열 $(s_N)$이 있다. 다음이 성립한다.

1. (어떤 수보다도 큰 소수) 모든 실수 $y$에 대하여 $y < p$이고 $p \equiv a \pmod q$인 소수 $p$가 있다.
2. (**디리클레 정리**, Dirichlet's theorem) 법 $q$로 $a$와 합동인 소수 전체의 집합
   $$
   \begin{aligned}
   \{p \in \mathbb{N} : {}&p\text{는 소수이고} \\
   &p \equiv a \pmod q\}
   \end{aligned}
   $$
   은 무한집합이다.
3. (한 구간의 역수합) $M$이 $M \ge 2$인 정수이고 $\ln M \ge 4\varphi(q)\, C(q)$이면
   $$
   s_{M \cdot M} - s_M \ge \frac{1}{4\varphi(q)}
   $$
   이다.
4. (역수합의 발산)
   - (i) $(s_N)$은 단조증가이다.
   - (ii) 모든 실수 $B$에 대하여 $B < s_N$인 자연수 $N$이 있고, $N \le M$인 모든 자연수 $M$에서도 $B < s_M$이다.
   - (iii) $(s_N)$은 수렴하지 않는다.
:::

:::english
Let $q$ be a natural number and $a$ an integer with $\gcd(a, q) = 1$, and let $s_N = \sum_{p \le N,\ p \equiv a \pmod q} 1/p$.

1. For every real $y$ there is a prime $p > y$ with $p \equiv a \pmod q$.
2. (**Dirichlet's theorem**) The set of primes $p \equiv a \pmod q$ is infinite.
3. If $M \ge 2$ is an integer with $\ln M \ge 4\varphi(q)C(q)$, then $s_{M \cdot M} - s_M \ge 1/(4\varphi(q))$.
4. (i) $(s_N)$ is monotone increasing; (ii) for every real $B$ there is $N$ with $B < s_M$ for all $M \ge N$; (iii) $(s_N)$ does not converge.
:::

## 직관

등차수열의 메르텐스 제1 정리에 의해 법 $q$로 $a$와 합동인 소수 위의 $\ln p/p$의 합은 $\ln N/\varphi(q)$처럼 끝없이 커집니다. 그런 소수가 유한 개뿐이라면 이 합은 어느 $N$부터 더 이상 커지지 않을 것이므로, 소수는 계속 새로 나와야 합니다.

역수합이 발산한다는 것은 조금 더 셉니다. $M$에서 $M^2$까지 $\ln p/p$의 합은 약 $\ln M/\varphi(q)$만큼 늘고, 그 구간에서 $\ln p$는 $2\ln M$ 이하이므로 $1/p$의 합은 약 $1/(2\varphi(q))$ 이상 늘어납니다. $M$이 충분히 크면 상수 $C(q)$의 몫을 빼도 $1/(4\varphi(q))$가 남고, $M$, $M^2$, $M^4$, $\dots$의 구간마다 이만큼씩 쌓이므로 합은 끝없이 커집니다.

## 증명

:::idea
(1)은 메르텐스 제1 정리의 아래 어림이 $y$ 이하의 소수만의 합보다 커지는 $N$을 고릅니다. (2)는 유한집합이면 그 원소의 합보다 큰 원소가 있어야 한다는 모순입니다. (3)은 구간에서 $1/p \ge (\ln p/p)/(2\ln M)$을 쓰고, (4)는 (3)을 귀납으로 쌓습니다.
:::

:::proof
아래에서 $\varphi = \varphi(q)$, $C = C(q)$로 쓰고, 실수 $x$에서
$$
A_a(x) = \sum_{\substack{p \le x \\ p \equiv a \pmod q}} \frac{\ln p}{p}
$$
로 둔다. $A_a$는 이 증명 안에서만 쓰는 이름이다. 실수 $x$에서 $Q(x) = \{p \in \operatorname{Pr}(x) : p \equiv a \pmod q\}$로 두면($Q$도 이 증명 안의 이름이다), [[prime-counting|x 이하인 소수의 집합과 개수]]의 (2)에 의해 $x \le x'$이면 $Q(x) \subseteq Q(x')$이다. 이때 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)에 의해 $Q(x')$ 위의 합은 $Q(x)$ 위의 합과 $Q(x') - Q(x)$ 위의 합의 합이다. 소수 $p \ge 2$에서 $1/p > 0$이고, [[natural-logarithm|자연로그]]의 (3)과 (1)에 의해 $\ln p > \ln 1 = 0$이므로 $\ln p/p > 0$이다.

**1의 증명.** $K_0 = A_a(y)$로 둔다. [[laws-of-logarithm|로그의 법칙]]의 (5)에 의해 양의 실수 $K$가 있어 $K < x$인 모든 양의 실수 $x$에서 $\varphi(C + K_0) < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $y$, $K$, $1$보다 큰 자연수 $N$이 있다. 그러면 $N \ge 2$이고 $\ln N > \varphi(C + K_0)$이다. 등차수열의 메르텐스 제1 정리의 (3)에 의해
$$
A_a(N) > \frac{\ln N}{\varphi} - C > K_0
$$
이다. $y < N$이므로 $A_a(N) = K_0 + \sum_{p \in Q(N) - Q(y)} \ln p/p$이고, 따라서 이 마지막 합은 $0$보다 크다. 유한집합 위의 합의 (1)의 (ii)에 의해 $Q(N) - Q(y)$는 공집합이 아니다. 그 원소 $p$는 $p \equiv a \pmod q$인 소수이고, $p \notin \operatorname{Pr}(y)$이므로 $y < p$이다.

**2의 증명.** [[proof-by-contradiction|귀류법]]으로 보인다. 그 집합 $T_a$가 유한집합이라 하고, $T_a$ 위에서 값이 $p$인 함수의 합을 $y = \sum_{p \in T_a} p$로 둔다. (1)에 의해 $y < p$인 $p \in T_a$가 있다. 모든 $p' \in T_a$에서 $p' > 0$이므로 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)에 의해 $p = \sum_{p' \in \{p\}} p' \le y$이다. 모순이므로 $T_a$는 무한집합이다.

**3의 증명.** $M \ge 2$이므로 $\ln M > 0$이고, 로그의 법칙의 (1)에 의해 $\ln(M \cdot M) = 2\ln M$이다. $D = Q(M \cdot M) - Q(M)$으로 두면
$$
\begin{aligned}
s_{M \cdot M} - s_M &= \sum_{p \in D} \frac{1}{p}, \\
A_a(M \cdot M) - A_a(M) &= \sum_{p \in D} \frac{\ln p}{p}
\end{aligned}
$$
이다. $p \in D$이면 $p \le M \cdot M$이므로 자연로그의 (3)에 의해 $0 < \ln p \le 2\ln M$이고, $1/p \ge (\ln p/p)/(2\ln M)$이다. 유한집합 위의 합의 (4)의 (ii), (i)과 등차수열의 메르텐스 제1 정리의 (3)을 $N = M \cdot M$과 $N = M$에 쓰면
$$
\begin{aligned}
&s_{M \cdot M} - s_M \\
&\quad \ge \frac{A_a(M \cdot M) - A_a(M)}{2\ln M} \\
&\quad > \frac{1}{2\ln M}\Bigl( \frac{2\ln M}{\varphi} - C \\
&\qquad\qquad - \frac{\ln M}{\varphi} - C \Bigr) \\
&\quad = \frac{1}{2\varphi} - \frac{C}{\ln M}
\end{aligned}
$$
이다. $\ln M \ge 4\varphi C$이고 $C > 0$이므로 $C/\ln M \le 1/(4\varphi)$이고, 오른쪽은 $1/(4\varphi)$ 이상이다.

**4의 증명.** (i) 자연수 $N$에서 $Q(N) \subseteq Q(N + 1)$이고 $Q(N + 1) - Q(N)$ 위의 $1/p$는 양수이므로 유한집합 위의 합의 (5)의 (iii)에 의해 $s_N \le s_{N+1}$이다.

(ii) 로그의 법칙의 (5)와 아르키메데스 성질의 (1)로 (1)의 증명처럼 $\ln M_0 \ge 4\varphi C$인 정수 $M_0 \ge 2$를 하나 고정한다. 자연수 $k$에 대한 명제 "$N \ge M_0$이고 $s_N \ge k/(4\varphi)$인 정수 $N$이 있다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 $N = M_0 \cdot M_0 \ge M_0$이 그런 수이다. (3)과 $s_{M_0} \ge 0$에 의해 $s_N \ge 1/(4\varphi)$이기 때문이다. $k$에서 $N$이 그런 수이면, $N \ge M_0 \ge 2$이고 자연로그의 (3)에 의해 $\ln N \ge \ln M_0 \ge 4\varphi C$이다. 그래서 (3)에 의해 $s_{N \cdot N} \ge s_N + 1/(4\varphi) \ge (k + 1)/(4\varphi)$이고, $N \cdot N \ge N \ge M_0$이므로 $N \cdot N$이 $k + 1$의 그런 수이다.

실수 $B$가 주어지면 아르키메데스 성질의 (2)에 의해 $B < k \cdot \tfrac{1}{4\varphi}$인 자연수 $k$가 있고, 위의 명제의 $N$에서 $B < s_N$이다. $N \le M$이면 (i)에 의해 $s_N \le s_M$이므로 $B < s_M$이다.

(iii) $(s_N)$이 수렴한다면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 모든 $N$에서 $|s_N| \le B$인 실수 $B$가 있어야 하는데, 이것은 (ii)와 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[q = 1 이면 소수의 무한성과 역수합의 발산이다]
$q = 1$이면 모든 정수가 법 $1$로 서로 합동이므로 (2)의 집합은 소수 전체의 집합이고, $s_N$은 $N$ 이하인 모든 소수의 역수합입니다. 그래서 (2)는 [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (1)과, (4)는 [[sum-of-prime-reciprocals-diverges|소수의 역수의 합은 발산한다]]와 같은 진술입니다. 증명의 길은 다릅니다. 앞의 두 항목은 유클리드식 논법과 에르되시의 세기로 증명하고, 이 항목은 지표와 $L(1, \chi) \ne 0$을 거칩니다.
:::

:::counterexample[gcd(a, q) ≠ 1 이면 소수가 많아야 하나이다]
$q = 6$, $a = 3$이면 $p \equiv 3 \pmod 6$인 소수 $p$는 $3$으로 나누어떨어지므로 $p = 3$뿐입니다. 일반적으로 $d = \gcd(a, q) > 1$이면 $p \equiv a \pmod q$인 수는 $d$로 나누어떨어지므로, 그런 소수는 $d$ 자신이 소수일 때의 $d$ 하나뿐이거나 없습니다. 증명에서 $\gcd(a, q) = 1$은 등차수열의 메르텐스 제1 정리를 쓸 때 필요합니다.
:::

## 확인 질문

:::check[$q = 4$, $a = 3$에서 (1)이 $y = 100$에 대해 주는 소수 가운데 가장 작은 것은 무엇입니까?]
$100$보다 크고 $4$로 나눈 나머지가 $3$인 수는 $103, 107, 111, \dots$이고, $103$은 소수입니다($\sqrt{103} < 11$이고 $2, 3, 5, 7$로 나누어떨어지지 않습니다). (1)은 그런 소수가 있다는 것만 말하고 어느 것인지는 말하지 않습니다.
:::
