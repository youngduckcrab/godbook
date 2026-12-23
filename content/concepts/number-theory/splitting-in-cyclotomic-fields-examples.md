---
title: 원분체의 분해의 예
title_en: Examples of Splitting in Cyclotomic Fields
aliases: [원분체에서 소수의 분해의 예, examples of prime decomposition in cyclotomic fields]
kind: proposition
field: number-theory
msc: ["11R18", "11R04"]
level: undergrad
summary: "5, 7, 8, 11, 12번째 원분체에서 작은 소수가 분해되는 꼴을 모두 구한다. 7번째와 11번째에서는 노름이 작은 소 아이디얼의 목록을 만들고, 8번째와 12번째에서는 유리수 위에서 기약인 두 사차식이 모든 소수를 법으로 기약이 아님을 보인다."
requires: [splitting-of-primes-in-cyclotomic-fields, ring-of-integers-of-cyclotomic-field, cyclotomic-field, cyclotomic-polynomial-examples, ring-of-integers-of-a-number-field, primes-above-a-rational-prime, galois-group-permutes-primes, order-modulo-n, primitive-root-modulo-n, irreducible-polynomial, evaluation-homomorphism, prime-number, euler-phi-function, quadratic-residue, roots-of-unity, splitting-fields-in-complex-numbers]
proof: full
sources:
  - ref: chen-napkin
    loc: "Ramification theory 장, (Optional) Decomposition and inertia groups 절, Example [Primes split before remaining inert] alg-NT/ramification.tex:409–437; The Frobenius element 장의 문제 절, alg-NT/frobenius.tex:811–816"
    checked: original
    note: "앞의 예는 5번째 원분체에서 19 가 두 소 아이디얼로 분해되고 잔류 차수가 2 임을 √5 를 써서 보인다. (1)의 (iii)에서 q ≡ 4 (mod 5) 인 경우이다. 뒤의 문제는 소수의 거듭제곱이 아닌 홀수 n 에서 Φₙ 이 어떤 소수를 법으로도 기약이 아님을 보이라는 것이다. (3)의 (ii)와 (5)의 (iii)은 짝수 n = 8 과 n = 12 에서 같은 결론이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "14장 Ramification in Cyclotomic Number Fields, Theorem 88 p.81, Theorem 91 p.84, Corollary 92 p.85"
    checked: original
    note: "이 항목의 모든 분해는 이 정리들의 공식에 n 과 q 를 넣은 값이다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 23, p.204; 같은 장 뒷부분(p.209 부터 번호가 다시 시작한다)의 연습문제 20, p.211"
    checked: original
    note: "13번째 원분체에서 2, 3, 5, 7, 11, 13 을 분해하라는 문제로, (1), (2), (4)와 같은 종류의 계산이다. p.211 의 연습문제 20 은 p진수체와 5번째 원분체의 텐서곱이 몇 개의 체로 나뉘는지를 p 로 쓰라는 문제이고, 그 개수는 (1)의 g 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$은 [[roots-of-unity|1 의 n제곱근]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $n$번째 원분체는 [[cyclotomic-field|원분체]], 정수환은 [[ring-of-integers-of-a-number-field|수체의 정수환]], $e$, $f$, "완전히 갈라진다", 소 아이디얼 아래의 소수는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]], $q$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 것이다. 항마다 $\omega = \omega_n$이고 $E = \iota(\mathbb{Q})(\omega)$이며, $q$는 [[prime-number|소수]]이다. $e$, $f$, $g$는 차례로 $q$ 위의 $\mathcal{O}_E$의 소 아이디얼의 공통의 분기 지수, 공통의 잔류 차수, 개수이다. 법 $q$로 줄이기는 [[evaluation-homomorphism|대입 준동형]]의 (10)의 것이다.

1. ($n = 5$)
   - (i) $q = 5$이면 $(e, f, g) = (4, 1, 1)$이고 $\iota(5)\mathcal{O}_E = \big((1 - \omega)\mathcal{O}_E\big)^4$이다.
   - (ii) $q \equiv 1 \pmod 5$이면 $q$는 완전히 갈라진다. $q \equiv 2$이거나 $q \equiv 3 \pmod 5$이면 $\iota(q)\mathcal{O}_E$는 노름이 $q^4$인 소 아이디얼이다.
   - (iii) $q \equiv 4 \pmod 5$이면 $(e, f, g) = (1, 2, 2)$이다.
2. ($n = 7$)
   - (i) $q = 7$이면 $(e, f, g) = (6, 1, 1)$이다. $q \ne 7$이면 $e = 1$이고, $f$는 $q$를 $7$로 나눈 나머지가 $1$이면 $1$, $6$이면 $2$, $2$나 $4$이면 $3$, $3$이나 $5$이면 $6$이며 $g = 6/f$이다.
   - (ii) $2$ 위의 소 아이디얼은 둘이고 노름은 $8$이다. $\iota(3)\mathcal{O}_E$는 노름이 $729$인 소 아이디얼이다.
   - (iii) 노름이 $28$ 이하인 $\{0\}$이 아닌 소 아이디얼은 셋이다. $7$ 위의 하나와 $2$ 위의 둘이다.
3. ($n = 8$)
   - (i) $q = 2$이면 $(e, f, g) = (4, 1, 1)$이다. $q \equiv 1 \pmod 8$이면 $q$는 완전히 갈라지고, 그 밖의 홀수인 소수 $q$에서는 $(e, f, g) = (1, 2, 2)$이다.
   - (ii) $X^4 + 1$은 $\iota(\mathbb{Q})$ 위에서 [[irreducible-polynomial|기약]]이지만, 모든 소수 $q$에 대하여 법 $q$로 줄인 다항식은 $\mathbb{Z}_q[X]$에서 기약이 아니다.
4. ($n = 11$)
   - (i) $q = 11$이면 $(e, f, g) = (10, 1, 1)$이고, $q = 23$은 완전히 갈라진다.
   - (ii) $q = 2$이면 $\iota(2)\mathcal{O}_E$는 노름이 $1024$인 소 아이디얼이다. $q = 3$이면 $(e, f, g) = (1, 5, 2)$이다.
   - (iii) 노름이 $58$ 이하인 $\{0\}$이 아닌 소 아이디얼은 $11$개이다. $11$ 위의 하나와 $23$ 위의 열이다.
5. ($n = 12$)
   - (i) $q = 2$이면 $(e, f, g) = (2, 2, 1)$이고, $q = 3$일 때도 $(e, f, g) = (2, 2, 1)$이다.
   - (ii) $q \equiv 1 \pmod{12}$이면 $q$는 완전히 갈라지고, $q \ge 5$인 그 밖의 소수 $q$에서는 $(e, f, g) = (1, 2, 2)$이다.
   - (iii) $X^4 - X^2 + 1$은 $\iota(\mathbb{Q})$ 위에서 기약이지만, 모든 소수 $q$에 대하여 법 $q$로 줄인 다항식은 $\mathbb{Z}_q[X]$에서 기약이 아니다.
:::

:::english
Here $\omega_n$, $\iota(\mathbb{Q})$, cyclotomic fields, rings of integers, $e$, $f$, complete splitting, the prime below a prime ideal and prime ideals above $q$ are as in the corresponding entries. In each item $\omega = \omega_n$ and $E = \iota(\mathbb{Q})(\omega)$, and $q$ is a prime number. The numbers $e$, $f$, $g$ are the common ramification index, the common residue degree and the number of the prime ideals of $\mathcal{O}_E$ above $q$. Reduction modulo $q$ is as in (10) of the entry on evaluation homomorphisms.

1. ($n = 5$)
   - (i) If $q = 5$, then $(e, f, g) = (4, 1, 1)$ and $\iota(5)\mathcal{O}_E = \big((1 - \omega)\mathcal{O}_E\big)^4$.
   - (ii) If $q \equiv 1 \pmod 5$, then $q$ splits completely. If $q \equiv 2$ or $q \equiv 3 \pmod 5$, then $\iota(q)\mathcal{O}_E$ is a prime ideal of norm $q^4$.
   - (iii) If $q \equiv 4 \pmod 5$, then $(e, f, g) = (1, 2, 2)$.
2. ($n = 7$)
   - (i) If $q = 7$, then $(e, f, g) = (6, 1, 1)$. If $q \ne 7$, then $e = 1$, and $f$ is $1$, $2$, $3$ or $6$ according to whether the remainder of $q$ on division by $7$ is $1$, is $6$, is $2$ or $4$, or is $3$ or $5$; moreover $g = 6/f$.
   - (ii) There are two prime ideals above $2$, each of norm $8$. The ideal $\iota(3)\mathcal{O}_E$ is a prime ideal of norm $729$.
   - (iii) There are three nonzero prime ideals of norm at most $28$: one above $7$ and two above $2$.
3. ($n = 8$)
   - (i) If $q = 2$, then $(e, f, g) = (4, 1, 1)$. If $q \equiv 1 \pmod 8$, then $q$ splits completely, and for every other odd prime $q$ we have $(e, f, g) = (1, 2, 2)$.
   - (ii) The polynomial $X^4 + 1$ is irreducible over $\iota(\mathbb{Q})$, but for every prime $q$ its reduction modulo $q$ is not irreducible in $\mathbb{Z}_q[X]$.
4. ($n = 11$)
   - (i) If $q = 11$, then $(e, f, g) = (10, 1, 1)$, and $q = 23$ splits completely.
   - (ii) If $q = 2$, then $\iota(2)\mathcal{O}_E$ is a prime ideal of norm $1024$. If $q = 3$, then $(e, f, g) = (1, 5, 2)$.
   - (iii) There are $11$ nonzero prime ideals of norm at most $58$: one above $11$ and ten above $23$.
5. ($n = 12$)
   - (i) If $q = 2$, then $(e, f, g) = (2, 2, 1)$, and if $q = 3$, then also $(e, f, g) = (2, 2, 1)$.
   - (ii) If $q \equiv 1 \pmod{12}$, then $q$ splits completely, and for every other prime $q \ge 5$ we have $(e, f, g) = (1, 2, 2)$.
   - (iii) The polynomial $X^4 - X^2 + 1$ is irreducible over $\iota(\mathbb{Q})$, but for every prime $q$ its reduction modulo $q$ is not irreducible in $\mathbb{Z}_q[X]$.
:::

## 직관

원분체에서 소수를 분해하는 일은 나머지의 표를 만드는 일입니다. $n$을 하나 정하면, $n$과 서로소인 나머지마다 위수를 한 번 계산해 두는 것으로 $n$을 나누지 않는 모든 소수의 분해가 정해집니다. 소수가 얼마나 큰지는 상관이 없습니다.

노름이 작은 소 아이디얼을 모두 찾을 때도 이 표가 쓸모 있습니다. 잔류 차수가 $f$인 소 아이디얼의 노름은 $q^f$이므로, 작은 소수라도 위수가 크면 노름이 커집니다. $11$번째 원분체에서 $2$ 위의 소 아이디얼은 노름이 $1024$나 됩니다. 노름이 작으려면 $q$가 작으면서 위수도 작아야 합니다. $11$번째 원분체에서 노름의 한계를 $58$로 두면 남는 소수는 $11$과 $23$뿐입니다.

(3)과 (5)는 표의 생김새에서 다항식의 성질을 읽은 것입니다. $U(8)$과 $U(12)$에서는 어떤 나머지도 제곱하면 $1$이 됩니다. 위수가 $4$인 나머지가 없으니 잔류 차수가 $4$인 소수도 없고, 원분다항식은 어떤 소수를 법으로 보아도 차수가 $2$ 이하인 조각으로 쪼개집니다. 그래서 법 $q$로 줄여 기약임을 확인하는 방법으로는 이 두 다항식이 기약임을 알아낼 수 없습니다.

## 증명

:::idea
$n$을 나누지 않는 소수는 $\operatorname{ord}_n(q)$를 계산하고, 나누는 소수는 $n = q^k l$로 써서 $\varphi(q^k)$과 $\operatorname{ord}_l(q)$를 계산한다. 노름이 작은 소 아이디얼은 $f$의 값마다 $q^f$이 한계를 넘지 않는 $q$를 찾는다.
:::

:::hint
(4)의 (iii)에서 $f$는 $10$의 약수입니다. $f = 1$, $2$, $5$, $10$마다 $q^f \le 58$인 소수 $q$ 가운데 $\operatorname{ord}_{11}(q) = f$인 것이 있는지 보세요.
:::

:::proof
$q \nmid n$이면 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (3)에 의해 $e = 1$, $f = \operatorname{ord}_n(q)$, $g = \varphi(n)/f$이고 노름은 $q^f$이다. $q$가 $n$을 나누면 그 항목의 (7)을 쓴다. [[order-modulo-n|법 n에서의 위수]]는 $q$를 $n$으로 나눈 나머지로 정해지고, $n = 5, 7, 8, 11, 12$에서 [[euler-phi-function|오일러 피 함수]]의 값은 차례로 $4, 6, 4, 10, 4$이다.

**(1)** $q = 5$이면 $k = 1$, $l = 1$이므로 $e = \varphi(5) = 4$, $f = g = 1$이고, 아이디얼의 식은 [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (2)이다. $1$의 위수는 $1$이다. $2^2 = 4$, $2^3 \equiv 3$, $2^4 \equiv 1$이고 $3^2 \equiv 4$, $3^3 \equiv 2$, $3^4 \equiv 1 \pmod 5$이므로 $2$와 $3$의 위수는 $4$이다. $4^2 \equiv 1 \pmod 5$이므로 $4$의 위수는 $2$이다. $q \equiv 2, 3 \pmod 5$이면 $f = 4$, $g = 1$, $e = 1$이므로 $\iota(q)\mathcal{O}_E$가 소 아이디얼이다.

**(2)** (i) $q = 7$이면 (7)에서 $e = \varphi(7) = 6$이고 $f = g = 1$이다. $3$의 거듭제곱 $3, 3^2, \dots, 3^6$을 $7$로 나눈 나머지는 차례로 $3, 2, 6, 4, 5, 1$이므로 $3$의 위수는 $6$이다. $2, 4, 1$에서 $2$의 위수는 $3$이고, $4, 2, 1$에서 $4$의 위수도 $3$이며, $6^2 \equiv 1$에서 $6$의 위수는 $2$이다. $5$의 거듭제곱의 나머지는 $5, 4, 6, 2, 3, 1$이므로 $5$의 위수는 $6$이다.

(ii) $q = 2$이면 $f = 3$, $g = 2$이고 노름은 $2^3 = 8$이다. $q = 3$이면 $f = 6$, $g = 1$이고 노름은 $3^6 = 729$이다.

(iii) $q = 7$이면 노름은 $7$이고 소 아이디얼은 하나이다. $q \ne 7$이고 $q^f \le 28$이라 하자. $f = 1$이면 $q \equiv 1 \pmod 7$이고 $q \le 28$이므로 $q$는 $8, 15, 22$ 가운데 있어야 하는데 셋 다 소수가 아니다. $f = 2$이면 $q \le 5$인데 $q \equiv 6 \pmod 7$인 그런 소수는 없다. $f = 3$이면 $q \le 3$이고, $q \equiv 2$이거나 $q \equiv 4 \pmod 7$이므로 $q = 2$이다. $f = 6$이면 $q^6 \ge 64 > 28$이다. 따라서 남는 것은 $2$ 위의 두 소 아이디얼이다.

**(3)** (i) $q = 2$이면 $8 = 2^3$이므로 $e = \varphi(8) = 4$, $f = g = 1$이다. $3^2 = 9$, $5^2 = 25$, $7^2 = 49$는 모두 $8$로 나눈 나머지가 $1$이므로, $3, 5, 7$의 위수는 $2$이다.

(ii) [[cyclotomic-polynomial-examples|원분다항식의 예]]의 (1)에 의해 $\Phi_8 = X^4 + 1$이고 기약이다. $q$가 홀수이면 원분체에서 소수의 분해의 (5)에 의해 법 $q$로 줄인 다항식은 차수가 $f$인 기약 다항식의 곱인데 $f \le 2$이므로 기약이 아니다. $q = 2$이면 $\mathbb{Z}_2[X]$에서 $X^4 + 1 = (X + 1)^4$이다.

**(4)** (i) $q = 11$이면 $e = \varphi(11) = 10$이고 $f = g = 1$이다. $23$은 [[quadratic-residue|이차잉여]]의 (8)에 의해 소수이고($23$을 $2, 3, 4$로 나눈 나머지는 $1, 2, 3$이고 $5^2 > 23$이다) $23 \equiv 1 \pmod{11}$이므로 완전히 갈라진다.

(ii) $\operatorname{ord}_{11}(2)$는 $\varphi(11) = 10$의 약수이다. $2^2 = 4$이고 $2^5 = 32 \equiv -1 \pmod{11}$이므로 $1$, $2$, $5$가 아니고, 따라서 $10$이다. 곧 $2$는 법 $11$의 [[primitive-root-modulo-n|원시근]]이고 $\iota(2)\mathcal{O}_E$는 노름이 $2^{10} = 1024$인 소 아이디얼이다. $3^5 = 243 = 11 \cdot 22 + 1$이고 $3 \not\equiv 1$이므로 $\operatorname{ord}_{11}(3) = 5$이고 $g = 2$이다.

(iii) $q = 11$이면 노름은 $11$이고 소 아이디얼은 하나이다. $q \ne 11$이고 $q^f \le 58$이라 하자. $f$는 $10$의 약수이다. $f = 1$이면 $q \equiv 1 \pmod{11}$이므로 $q$는 $12, 23, 34, 45, 56$ 가운데 있고, 소수는 $23$뿐이다. $f = 2$이면 $q \le 7$인데, $2^2 = 4$, $3^2 = 9$, $5^2 \equiv 3$, $7^2 \equiv 5 \pmod{11}$이므로 위수가 $2$인 것이 없다. $f = 5$이면 $3^5 > 58$이므로 $q = 2$인데 $2$의 위수는 $10$이다. $f = 10$이면 $q^{10} \ge 1024 > 58$이다. 따라서 남는 것은 $23$ 위의 열 개이고 그 노름은 $23$이다.

**(5)** (i) $12 = 2^2 \cdot 3$이고 $\operatorname{ord}_3(2) = 2$이므로 $q = 2$에서 $e = \varphi(4) = 2$, $f = 2$, $g = \varphi(3)/2 = 1$이다. $12 = 3 \cdot 4$이고 $\operatorname{ord}_4(3) = 2$이므로 $q = 3$에서 $e = \varphi(3) = 2$, $f = 2$, $g = \varphi(4)/2 = 1$이다.

(ii) $q \ge 5$인 소수를 $12$로 나눈 나머지는 $1, 5, 7, 11$ 가운데 하나이고, $25$, $49$, $121$을 $12$로 나눈 나머지는 모두 $1$이므로 $5, 7, 11$의 위수는 $2$이다.

(iii) 원분다항식의 예의 (1)에 의해 $\Phi_{12} = X^4 - X^2 + 1$이고 기약이다. $q \ge 5$이면 (3)의 (ii)와 같은 까닭으로 법 $q$로 줄인 다항식은 기약이 아니다. $\mathbb{Z}_2[X]$에서는 $X^4 - X^2 + 1 = (X^2 + X + 1)^2$이고, $\mathbb{Z}_3[X]$에서는 $X^4 - X^2 + 1 = (X^2 + 1)^2$이다.
:::

## 예시와 반례

:::example[$X^4 + 1$을 법 $3$, $5$, $7$, $17$로 인수분해하기]
(3)의 (ii)가 말하는 인수를 실제로 적으면 다음과 같습니다. 정수 계수로 적은 식을 법 $q$로 읽습니다.
$$
\begin{aligned}
q = 3 :\ & (X^2 + X - 1) \\
&\cdot (X^2 - X - 1), \\
q = 5 :\ & (X^2 + 2)(X^2 - 2), \\
q = 7 :\ & (X^2 + 3X + 1) \\
&\cdot (X^2 - 3X + 1), \\
q = 17 :\ & (X - 2)(X + 2) \\
&\cdot (X - 8)(X + 8)
\end{aligned}
$$
$17 \equiv 1 \pmod 8$이므로 $17$에서만 일차식의 곱이 됩니다.
:::

:::example[$7$번째 원분체에서 $13$과 $29$]
$13$을 $7$로 나눈 나머지는 $6$이므로 $f = 2$, $g = 3$입니다. 실제로 법 $13$으로 $X^6 + X^5 + \cdots + X + 1$은 $(X^2 + 3X + 1)(X^2 + 5X + 1)(X^2 + 6X + 1)$입니다. 소 아이디얼 셋의 노름은 $169$입니다. $29$는 나머지가 $1$이므로 완전히 갈라져, 노름이 $29$인 소 아이디얼이 여섯 있습니다. (2)의 (iii)의 한계 $28$을 하나만 올려도 목록이 여섯 개 늘어납니다.
:::

:::counterexample[법 $q$로 기약인 소수가 있는 $n = 5$]
(3)과 (5)의 결론은 차수가 $4$인 모든 원분체에서 성립하는 것이 아닙니다. $5$번째 원분체도 차수가 $4$이지만, $2$는 법 $5$의 원시근이므로 $X^4 + X^3 + X^2 + X + 1$은 $\mathbb{Z}_2[X]$에서 기약입니다. $U(5)$에는 위수가 $4$인 원소가 있고 $U(8)$과 $U(12)$에는 없습니다.
:::

## 확인 질문

:::check[$5$번째 원분체에서 $29$는 어떻게 분해되는가?]
$29 \equiv 4 \pmod 5$이므로 (1)의 (iii)에 의해 노름이 $29^2 = 841$인 서로 다른 두 소 아이디얼의 곱입니다. 법 $29$로 $X^4 + X^3 + X^2 + X + 1$은 $(X^2 + 6X + 1)(X^2 - 5X + 1)$이고, 두 이차식은 기약입니다.
:::

:::check[$11$번째 원분체에서 노름이 정확히 $243$인 소 아이디얼은 몇 개인가?]
노름이 $3$의 거듭제곱이므로 아래의 소수는 $3$입니다. (4)의 (ii)에 의해 $f = 5$이고 $3^5 = 243$이므로 $3$ 위의 두 소 아이디얼이 모두 그렇습니다. 답은 $2$개입니다.
:::
