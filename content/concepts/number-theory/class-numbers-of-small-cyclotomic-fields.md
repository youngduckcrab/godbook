---
title: 작은 원분체의 류수
title_en: Class Numbers of Small Cyclotomic Fields
aliases: [원분체의 류수, 5 번째 원분체의 류수, 7 번째 원분체의 류수, 11 번째 원분체의 류수, class number of a cyclotomic field, cyclotomic fields with class number one]
kind: proposition
field: number-theory
msc: ["11R18", "11R29", "11R04"]
level: undergrad
summary: "n 이 12 이하인 자연수이면 n 번째 원분체의 류수는 1 이다. n = 5, 12 에서는 민코프스키 한계가 2 보다 작고, n = 7 에서는 한계 이하의 소 아이디얼이 없으며, n = 11 에서는 23 위의 소 아이디얼의 생성원 ω³ − ω − 1 을 찾는다."
requires: [roots-of-unity, cyclotomic-field, splitting-fields-in-complex-numbers, galois-group-of-cyclotomic-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, class-group-of-a-number-field, small-elements-in-ideals, minkowski-bound, maximal-and-prime-ideals, ideal, galois-group-permutes-primes, principal-ideal-domain, unique-factorization-domain, discriminant-of-cyclotomic-integers, ring-of-integers-of-cyclotomic-field, splitting-in-cyclotomic-fields-examples, signature-of-a-number-field, discriminant-of-a-number-field, trigonometric-values-and-pi-estimates, derivatives-of-cosine-and-sine, definition-of-pi, derivative-and-monotonicity, integral-basis-of-cubic-fields, number-field, cyclotomic-polynomial, embeddings-of-a-number-field, class-number-by-minkowski-bound, galois-number-field, primes-above-a-rational-prime, splitting-of-primes-in-cyclotomic-fields, order-modulo-n, cyclotomic-polynomial-examples, discriminant-and-index, factorization-into-prime-ideals, norm-of-a-product-of-ideals, quadratic-subfield-of-cyclotomic-field, euler-phi-function]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "12장 Ideal-Class Group and the Class Number, Examples (1) Cyclotomic number fields, Theorem 72 와 Corollary 73 p.70"
    checked: original
    note: "출처는 m ≥ 3 인 m번째 원분체 가운데 류수가 1 인 것이 목록의 29개뿐이라는 정리(J. Masley 와 H. Montgomery, 1976)를 증명 없이 적고, 홀수인 소수 p 에서는 p ≤ 19 일 때이고 그때뿐이라는 것을 따름정리로 적는다. 이 항목의 3, 4, 5, 7, 8, 9, 11, 12 가 목록에 있다. 6 과 10 은 목록에 없는데, 6번째와 10번째 원분체는 (7)과 같이 3번째와 5번째 원분체와 같은 체이다. 이 항목은 이 정리를 쓰지 않고 n = 12 까지를 직접 증명한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "14장 Ramification in Cyclotomic Number Fields, Theorem 91 pp.84–85"
    checked: original
    note: "원분체에서 소수가 어떻게 분해되는지를 위수로 적은 정리이다. 이 항목은 노름이 작은 소 아이디얼을 찾는 데 같은 내용의 항목을 인용한다. 출처의 증명은 다른 책을 가리킨다."
  - ref: stein-algebraic-number-theory
    loc: "7.3절 More About Computing Class Groups, Lemma 7.3.1 과 계산 순서, Example 7.3.2 p.84; 20장 Exercises, 23 p.204"
    checked: original
    note: "민코프스키 한계 이하의 소수를 분해해 소 아이디얼의 류가 생성하는 군을 찾는 순서이다. 이 항목은 그 순서를 원분체에 쓴다. Example 7.3.2 의 ℚ(i) 는 (1)의 n = 4 인 체이다. 연습문제 23 은 13번째 원분체에서 작은 소수들을 분해하고, 소 아이디얼의 개수와 법 13 에서의 위수 사이의 관계를 추측하게 한다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/ClassNumber.lean:185–209, isPrincipalIdealRing_of_isPrincipal_of_lt_or_isPrincipal_of_mem_primesOver_of_mem_Icc, :231–233, Rat.classNumber_eq"
    checked: original
    note: "갈루아 수체에서는 민코프스키 한계 이하의 소수 p 마다 p 위의 소 아이디얼 하나만 보면 된다는 정리이다. 그 하나의 노름이 한계보다 크거나 그 하나가 주 아이디얼이면 정수환이 주 아이디얼 정역이다. (4)에서 23 위의 소 아이디얼 하나의 생성원만 찾는 까닭이 이것과 같다. Rat.classNumber_eq 는 유리수체의 류수가 1 이라는 정리로, (1)의 n = 1, 2 인 경우이다."
  - ref: best-et-al-flt-regular-primes
    loc: "1절 pp.36:1–36:2; 3절 끝 p.36:5"
    checked: original
    note: "정칙 소수를 p번째 원분체의 류수로 정의하고, 100 보다 작은 소수 가운데 정칙이 아닌 것이 37, 59, 67 뿐이라고 증명 없이 적는다. 3절 끝에서는 특정한 소수가 정칙임을 이 정의로 보이려면 류수를 계산해야 한다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$은 [[roots-of-unity|1 의 n제곱근]], $n$번째 원분체 $\iota(\mathbb{Q})(\omega_n)$은 [[cyclotomic-field|원분체]], $\iota$와 $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, $\gcd(a, n) = 1$인 정수 $a$에 대한 자기동형 $\sigma_a$는 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 것이다. $\operatorname{Nm}_E$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_E$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 아이디얼의 노름은 [[norm-of-an-ideal|정수환의 아이디얼과 노름]], 류군 $\operatorname{Cl}_E$와 류수 $|\operatorname{Cl}_E|$는 [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 것이다. $\mathsf{B}_E$는 [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]]의 것이고 $E$의 [[minkowski-bound|민코프스키 한계]]이다. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 주 아이디얼은 [[ideal|아이디얼]], 소수 $q$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 것이다. 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]], 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. 소 아이디얼은 모두 $\{0\}$이 아닌 것만 말한다.

$n$은 자연수이고 $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$이다.

1. ($n \le 4$) $1 \le n \le 4$이면 $\mathsf{B}_E < 2$이고 $|\operatorname{Cl}_E| = 1$이다.
2. ($n = 5$) $\mathsf{B}_E < 2$이고 $|\operatorname{Cl}_E| = 1$이다.
3. ($n = 7$) $\mathsf{B}_E < 5$이고, 노름이 $5$보다 작은 소 아이디얼은 없다. $|\operatorname{Cl}_E| = 1$이다.
4. ($n = 11$)
   - (i) $\mathsf{B}_E < 59$이다.
   - (ii) $\operatorname{Nm}_E(\omega^3 - \omega - 1) = 23$이다.
   - (iii) 노름이 $59$보다 작은 소 아이디얼은 노름이 $11$인 $(1 - \omega)\mathcal{O}_E$와, $1 \le a \le 10$인 정수 $a$마다 하나씩인 $(\omega^{3a} - \omega^a - 1)\mathcal{O}_E$뿐이다. 뒤의 열 개는 서로 다르고 노름은 모두 $23$이다.
   - (iv) $|\operatorname{Cl}_E| = 1$이다.
5. ($n = 8$, $n = 9$)
   - (i) $n = 8$이면 $\mathsf{B}_E < 3$이고, 노름이 $3$보다 작은 소 아이디얼은 노름이 $2$인 $(1 - \omega)\mathcal{O}_E$뿐이다. $|\operatorname{Cl}_E| = 1$이다.
   - (ii) $n = 9$이면 $\mathsf{B}_E < 6$이고, 노름이 $6$보다 작은 소 아이디얼은 노름이 $3$인 $(1 - \omega)\mathcal{O}_E$뿐이다. $|\operatorname{Cl}_E| = 1$이다.
6. ($n = 12$) $\mathsf{B}_E < 2$이고 $|\operatorname{Cl}_E| = 1$이다.
7. (모아 적기) $1 \le n \le 12$이거나 $n$이 $14$, $18$, $22$ 가운데 하나이면 $|\operatorname{Cl}_E| = 1$이고, $\mathcal{O}_E$는 주 아이디얼 정역이자 유일 인수분해 정역이다. $n = 6, 10, 14, 18, 22$일 때 $E$는 차례로 $3, 5, 7, 9, 11$번째 원분체와 같은 체이다.
:::

:::english
Here $\omega_n = \exp(2\pi i / n)$, the $n$th cyclotomic field is $\iota(\mathbb{Q})(\omega_n) \subseteq \mathbb{C}$, and for an integer $a$ with $\gcd(a, n) = 1$ the automorphism $\sigma_a$ sends $\omega_n$ to $\omega_n^a$. The norm is $\operatorname{Nm}_E$, the ring of integers is $\mathcal{O}_E$, the norm of an ideal is its index, and $\operatorname{Cl}_E$ is the ideal class group with class number $|\operatorname{Cl}_E|$. The number $\mathsf{B}_E$ is the Minkowski bound of $E$. All prime ideals are understood to be nonzero.

Let $n$ be a positive integer, $\omega = \omega_n$ and $E = \iota(\mathbb{Q})(\omega)$.

1. ($n \le 4$) If $1 \le n \le 4$, then $\mathsf{B}_E < 2$ and $|\operatorname{Cl}_E| = 1$.
2. ($n = 5$) $\mathsf{B}_E < 2$ and $|\operatorname{Cl}_E| = 1$.
3. ($n = 7$) $\mathsf{B}_E < 5$, and there is no prime ideal of norm less than $5$. We have $|\operatorname{Cl}_E| = 1$.
4. ($n = 11$)
   - (i) $\mathsf{B}_E < 59$.
   - (ii) $\operatorname{Nm}_E(\omega^3 - \omega - 1) = 23$.
   - (iii) The only prime ideals of norm less than $59$ are $(1 - \omega)\mathcal{O}_E$, of norm $11$, and the ideals $(\omega^{3a} - \omega^a - 1)\mathcal{O}_E$, one for each integer $a$ with $1 \le a \le 10$. These ten are distinct and all have norm $23$.
   - (iv) $|\operatorname{Cl}_E| = 1$.
5. ($n = 8$, $n = 9$)
   - (i) If $n = 8$, then $\mathsf{B}_E < 3$, and the only prime ideal of norm less than $3$ is $(1 - \omega)\mathcal{O}_E$, of norm $2$. We have $|\operatorname{Cl}_E| = 1$.
   - (ii) If $n = 9$, then $\mathsf{B}_E < 6$, and the only prime ideal of norm less than $6$ is $(1 - \omega)\mathcal{O}_E$, of norm $3$. We have $|\operatorname{Cl}_E| = 1$.
6. ($n = 12$) $\mathsf{B}_E < 2$ and $|\operatorname{Cl}_E| = 1$.
7. (Summary) If $1 \le n \le 12$ or $n$ is one of $14$, $18$, $22$, then $|\operatorname{Cl}_E| = 1$, and $\mathcal{O}_E$ is a principal ideal domain and a unique factorization domain. For $n = 6, 10, 14, 18, 22$ the field $E$ is the same as the $3$rd, $5$th, $7$th, $9$th, $11$th cyclotomic field, respectively.
:::

## 직관

류수가 $1$임을 보이려면 노름이 민코프스키 한계 이하인 소 아이디얼이 모두 주 아이디얼인지 보면 됩니다. 원분체에서는 두 가지가 살펴볼 것을 줄여 줍니다. 첫째, 소수 $q$ 위의 소 아이디얼의 노름은 $q$의 거듭제곱인데, $q$가 $n$을 나누지 않으면 지수가 법 $n$에서 $q$의 위수입니다. 그래서 $q$가 한계보다 작아도 노름은 한계보다 클 수 있습니다. 둘째, 갈루아 군이 $q$ 위의 소 아이디얼을 모두 서로 옮기므로 그 가운데 하나의 생성원만 찾으면 나머지의 생성원도 얻습니다.

$n = 7$에서 한계는 약 $4.13$입니다. $2$와 $3$은 한계보다 작지만 그 위의 소 아이디얼의 노름은 $8$과 $729$여서 살펴볼 것이 없습니다. $n = 11$에서는 한계가 약 $58.96$으로 커집니다. 노름이 이보다 작은 소 아이디얼은 $11$ 위의 하나와, 완전히 갈라지는 소수 $23$ 위의 열 개입니다. $11$ 위의 것은 $1 - \omega$가 생성하지만, $23$ 위의 것을 위해서는 노름이 $23$인 원소를 실제로 찾아야 합니다.

그 원소의 노름은 $10$개의 복소수의 곱이라 그대로 셈하기 번거롭습니다. $X^3 - X - 1$의 $\omega$에서의 값이라는 것을 쓰면 역할을 바꿀 수 있습니다. 두 다항식의 근의 차를 모두 곱하는 것이므로, 원분다항식 $\Phi_{11}$의 값을 삼차체에서 곱해도 같은 수가 나옵니다. 그러면 $3 \times 3$ 행렬의 행렬식 하나로 끝납니다.

## 증명

:::idea
체마다 판별식으로 한계를 어림하고, 원분체에서 소수가 분해되는 꼴로 노름이 한계보다 작은 소 아이디얼을 모두 찾는다. $p$의 거듭제곱 번째 원분체에서 $p$ 위의 소 아이디얼은 $(1 - \omega)\mathcal{O}_E$로 주 아이디얼이다. 남는 것은 $n = 11$에서 $23$ 위의 열 개이고, 노름이 $23$인 원소 하나와 갈루아 군으로 모두 얻는다.
:::

:::hint
$n = 5, 7, 8, 9$에서는 $\pi > 3$만으로 한계를 어림해도 된다. 어림한 수보다 노름이 작은 소 아이디얼은 무엇인가?
:::

:::hint
$\omega^3 - \omega - 1$의 노름은 $\sigma(\omega) - \beta$를 모두 곱한 것이다. 여기서 $\sigma$는 $E$의 매장이고 $\beta$는 $X^3 - X - 1$의 근이다. $\beta$를 하나 고정하고 먼저 곱하면 무엇이 되는가?
:::

:::hint
$\Phi_{11}(\gamma)(\gamma - 1) = \gamma^{11} - 1$이다. $\gamma^3 = \gamma + 1$이면 $\gamma^{11}$은 $1, \gamma, \gamma^2$으로 어떻게 쓰이는가?
:::

:::proof
"판별식 (4)"처럼 쓴 것은 [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]], "정수환 (1)"은 [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]], "분해의 예 (2)"는 [[splitting-in-cyclotomic-fields-examples|원분체의 분해의 예]]의 번호이다.

**쓰는 방법** $T$가 실수이고 $\mathsf{B}_E < T$라 하자. 노름이 $T$보다 작은 소 아이디얼이 모두 주 아이디얼이면(하나도 없을 때도 포함한다) 민코프스키 한계의 (3)에 의해 $|\operatorname{Cl}_E| = 1$이다. 특히 $\mathsf{B}_E < 2$이면 $|\operatorname{Cl}_E| = 1$이다.

$\varphi$를 [[euler-phi-function|오일러 피 함수]]라 하자. $n \ge 3$이면 판별식 (1)에 의해 $\varphi(n) = 2s$인 자연수 $s$가 있고 $E$의 매장의 유형은 $(0, s)$이므로([[signature-of-a-number-field|매장의 유형과 판별식의 부호]])
$$
\mathsf{B}_E = \Bigl(\frac{4}{\pi}\Bigr)^{s} \frac{(2s)!}{(2s)^{2s}} \sqrt{|\Delta_E|}
$$
이다. $\Delta_E$는 [[discriminant-of-a-number-field|수체의 판별식]]이고, $n = p^k \ge 3$($p$는 소수)이면 정수환 (3)의 (iii)에 의해 $|\Delta_E| = p^{e}$, $e = p^{k-1}(kp - k - 1)$이다. $\pi > 3$은 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)이다. 제곱근의 어림은 양변을 제곱해 확인한다.

**(1)** $n \le 2$이면 판별식 (1)에 의해 $E = \iota(\mathbb{Q})$이고, 아이디얼 안의 노름이 작은 원소의 (4)의 (i)에 의해 $\mathsf{B}_E = 1$이다. $n = 3$과 $n = 4$이면 판별식 (5)에 의해 $s = 1$이고 $|\Delta_E|$는 $3$과 $4$이므로 $\mathsf{B}_E = \frac{2}{\pi}\sqrt{|\Delta_E|} < \frac{2}{3} \cdot 2 < 2$이다.

**(2)** $n = 5$이면 $s = 2$, $|\Delta_E| = 5^3 = 125 < 12^2$이고 $\frac{4!}{4^4} = \frac{3}{32}$이므로
$$
\begin{aligned}
\mathsf{B}_E &= \frac{16}{\pi^2} \cdot \frac{3}{32} \sqrt{125} \\
&< \frac{3 \cdot 12}{2 \cdot 9} = 2
\end{aligned}
$$
이다.

**(3)** $n = 7$이면 $s = 3$, $|\Delta_E| = 7^5$이고 $\sqrt{7^5} = 49\sqrt{7}$이다. $7 < 2.65^2 = 7.0225$이고 $\frac{6!}{6^6} = \frac{5}{324}$이므로
$$
\begin{aligned}
\mathsf{B}_E &= \frac{64}{\pi^3} \cdot \frac{5}{324} \cdot 49\sqrt{7} \\
&< \frac{80 \cdot 49 \cdot 2.65}{81 \cdot 27} \\
&= \frac{10388}{2187} < 5
\end{aligned}
$$
이다. 분해의 예 (2)의 (iii)에 의해 노름이 $28$ 이하인 소 아이디얼은 $7$ 위의 하나와 $2$ 위의 둘뿐이고, 분해의 예 (2)의 (i)과 (ii)에 의해 노름은 $7$, $8$, $8$이다. 따라서 노름이 $5$보다 작은 소 아이디얼은 없다.

**(4)** (i) *$\pi$의 어림.* $t = 0.52355$라 하자. $t^3 > 0.1435$이고 $t^5 < 0.0394$이므로, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (i)을 $n = 4$에 쓰면
$$
\begin{aligned}
\sin t &\le t - \frac{t^3}{6} + \frac{t^5}{120} \\
&< 0.52355 - 0.02391 \\
&\qquad + 0.00033 \\
&= 0.49997 < \tfrac{1}{2}
\end{aligned}
$$
이다. 삼각함수의 값과 π 의 어림의 (2)에 의해 $\sin(\pi/6) = \frac{1}{2}$이다. [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $|x| < \pi/2$이면 $\cos x > 0$이므로, 코사인과 사인의 도함수의 (1)과 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 사인은 열린구간 $(-\pi/2, \pi/2)$에서 순증가이다. 원주율의 (4)에 의해 $1 < \pi/2$이므로 $t$와 $\pi/6$은 이 구간에 속한다. 그러므로 $t < \pi/6$이고 $\pi > 6t = 3.1413$이다.

$3.1413^2 > 9.8677$이고 $9.8677^2 > 97.37$이며 $97.37 \cdot 3.1413 > 305.85$이므로 $\pi^5 > 305.85$이다.

*한계.* $s = 5$, $|\Delta_E| = 11^9$이고 $\sqrt{11^9} = 11^4\sqrt{11}$이다. $11 < 3.3167^2$이므로
$$
\begin{aligned}
&4^5 \cdot \frac{10!}{10^{10}} \cdot 11^4 \sqrt{11} \\
&\quad < 1024 \cdot 0.00036288 \\
&\qquad \cdot 14641 \cdot 3.3167 \\
&\quad < 5440.44 \cdot 3.3167 \\
&\quad < 18045
\end{aligned}
$$
이다. $59 \cdot 305.85 = 18045.15$이므로 $\mathsf{B}_E < \frac{18045}{305.85} < 59$이다.

(ii) $g = X^3 - X - 1$, $\alpha = \omega^3 - \omega - 1 = g^{\iota}(\omega)$라 하자. $\gamma$를 $g^{\iota}$의 복소수 근 하나, $M = \iota(\mathbb{Q})(\gamma)$라 하자. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (2)에 의해 $M$은 차수가 $3$인 [[number-field|수체]]이고 $1, \gamma, \gamma^2$은 그 기저이다. $g^{\iota}$는 $\gamma$를 근으로 갖는 차수 $3$인 모닉 다항식이므로 $\gamma$의 최소다항식이다. 수체의 노름과 대각합의 (5)의 (i)에 의해
$$
\begin{aligned}
g^{\iota} &= \prod_{\tau \in \operatorname{Emb}(M)} \bigl(X - \tau(\gamma)\bigr), \\
\Phi_{11} &= \prod_{\sigma \in \operatorname{Emb}(E)} \bigl(X - \sigma(\omega)\bigr)
\end{aligned}
$$
이다. $\omega$의 최소다항식이 [[cyclotomic-polynomial|원분다항식]] $\Phi_{11}$이라는 것은 원분다항식의 도함수와 판별식의 진술에 있고, $\operatorname{Emb}$는 [[embeddings-of-a-number-field|수체의 매장]] 전체의 집합이다. 수체의 노름과 대각합의 (1)에 의해
$$
\begin{aligned}
\iota(\operatorname{Nm}_E(\alpha)) &= \prod_{\sigma} g^{\iota}(\sigma(\omega)) \\
&= \prod_{\sigma} \prod_{\tau} \bigl(\sigma(\omega) - \tau(\gamma)\bigr) \\
&= \prod_{\tau} \prod_{\sigma} \bigl(\tau(\gamma) - \sigma(\omega)\bigr) \\
&= \prod_{\tau} \Phi_{11}(\tau(\gamma)) \\
&= \iota(\operatorname{Nm}_M(\Phi_{11}(\gamma)))
\end{aligned}
$$
이다. 셋째 등호에서 $\sigma$는 $10$개이므로 부호는 바뀌지 않고, 마지막 등호는 $\Phi_{11}$의 계수가 $\iota(\mathbb{Q})$에 속해 $\Phi_{11}(\tau(\gamma)) = \tau(\Phi_{11}(\gamma))$라는 데서 나온다. 따라서 $\operatorname{Nm}_E(\alpha) = \operatorname{Nm}_M(\Phi_{11}(\gamma))$이다.

원분다항식의 (5)에 의해 $\Phi_{11}(\gamma)(\gamma - 1) = \gamma^{11} - 1$이고, [[class-number-by-minkowski-bound|민코프스키 한계로 류군 구하기]]의 (1)의 (i)에 의해 $\operatorname{Nm}_M(\gamma - 1) = (-1)^3 g(1) = 1$이다. 노름은 곱셈적이므로 $\operatorname{Nm}_E(\alpha) = \operatorname{Nm}_M(\gamma^{11} - 1)$이다. $\gamma^3 = \gamma + 1$을 거듭 쓰면(정수 앞의 $\iota$는 줄인다)
$$
\begin{aligned}
\gamma^5 &= \gamma^3 + \gamma^2 = \gamma^2 + \gamma + 1, \\
\gamma^6 &= (\gamma + 1)^2 = \gamma^2 + 2\gamma + 1, \\
\gamma^{11} &= (\gamma^2 + \gamma + 1) \\
&\qquad \cdot (\gamma^2 + 2\gamma + 1) \\
&= \gamma^4 + 3\gamma^3 + 4\gamma^2 + 3\gamma + 1 \\
&= 5\gamma^2 + 7\gamma + 4
\end{aligned}
$$
이다. 마지막 등호에서 $\gamma^4 = \gamma^2 + \gamma$를 썼다. $\delta = \gamma^{11} - 1 = 3 + 7\gamma + 5\gamma^2$이면
$$
\begin{aligned}
\delta\gamma &= 3\gamma + 7\gamma^2 + 5(\gamma + 1) \\
&= 5 + 8\gamma + 7\gamma^2, \\
\delta\gamma^2 &= 5\gamma + 8\gamma^2 + 7(\gamma + 1) \\
&= 7 + 12\gamma + 8\gamma^2
\end{aligned}
$$
이다. 따라서 기저 $1, \gamma, \gamma^2$에 관한 $\delta$의 곱셈 사상의 행렬식은
$$
\begin{aligned}
&\det \begin{pmatrix} 3 & 5 & 7 \\ 7 & 8 & 12 \\ 5 & 7 & 8 \end{pmatrix} \\
&\quad = 3(64 - 84) - 5(56 - 60) \\
&\qquad + 7(49 - 40) \\
&\quad = -60 + 20 + 63 = 23
\end{aligned}
$$
을 $\iota$로 옮긴 것이고, 노름의 정의에 의해 $\operatorname{Nm}_E(\alpha) = 23$이다.

(iii) 소 아이디얼의 노름은 정수이므로 노름이 $59$보다 작은 것은 $58$ 이하인 것이다. 분해의 예 (4)의 (iii)에 의해 그런 소 아이디얼은 $11$ 위의 하나와 $23$ 위의 열 개이다. $11$ 위의 하나는 정수환 (1)에 의해 노름이 $11$인 $(1 - \omega)\mathcal{O}_E$이다.

(ii)와 정수환의 아이디얼과 노름의 (2)의 (ii), (6)의 (ii), (4)의 (i)에 의해 $\alpha\mathcal{O}_E$는 노름이 $23$인 소 아이디얼이고 $\iota(23) \in \alpha\mathcal{O}_E$이다. 곧 $\alpha\mathcal{O}_E$는 $23$ 위의 소 아이디얼이다. $E$는 [[galois-number-field|갈루아 수체]]이고 그 갈루아 군의 원소는 원분체의 갈루아 군의 (2)의 (iii)에 의해 $\sigma_1, \dots, \sigma_{10}$이다. $\sigma_a(\mathcal{O}_E) = \mathcal{O}_E$이므로
$$
\begin{aligned}
\sigma_a(\alpha\mathcal{O}_E) &= \sigma_a(\alpha)\mathcal{O}_E \\
&= (\omega^{3a} - \omega^a - 1)\mathcal{O}_E
\end{aligned}
$$
이다. 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (2)와 (3)에 의해 이 아이디얼들은 $23$ 위의 소 아이디얼이고, $23$ 위의 소 아이디얼은 모두 이 가운데 있다. $23$ 위의 소 아이디얼은 열 개이고 $a$도 열 개이므로 이들은 서로 다르다. 같은 항목의 (1)에 의해 노름은 모두 $23$이다.

(iv) (iii)의 소 아이디얼은 모두 주 아이디얼이므로 (i)에 의해 $|\operatorname{Cl}_E| = 1$이다.

**(5)** (i) $n = 8 = 2^3$이면 $s = 2$이고 $|\Delta_E| = 2^{4(6 - 3 - 1)} = 2^8$이므로
$$
\begin{aligned}
\mathsf{B}_E &= \frac{16}{\pi^2} \cdot \frac{3}{32} \cdot 16 = \frac{24}{\pi^2} \\
&< \frac{24}{9} < 3
\end{aligned}
$$
이다. 소 아이디얼의 노름은 그 아래의 소수의 거듭제곱이므로([[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (2)) 노름이 $3$보다 작은 것은 $2$ 위에 있고, 정수환 (1)에 의해 $2$ 위의 소 아이디얼은 노름이 $2$인 $(1 - \omega)\mathcal{O}_E$뿐이다.

(ii) $n = 9 = 3^2$이면 $s = 3$이고 $|\Delta_E| = 3^{3(6 - 2 - 1)} = 3^9$이다. $\sqrt{3^9} = 81\sqrt{3}$이고 $3 < 1.74^2 = 3.0276$이므로
$$
\begin{aligned}
\mathsf{B}_E &= \frac{64}{\pi^3} \cdot \frac{5}{324} \cdot 81\sqrt{3} \\
&= \frac{80\sqrt{3}}{\pi^3} \\
&< \frac{80 \cdot 1.74}{27} < 6
\end{aligned}
$$
이다. 노름이 $6$보다 작은 소 아이디얼의 아래의 소수는 $2$, $3$, $5$ 가운데 있다. $2 \nmid 9$, $5 \nmid 9$이므로 [[splitting-of-primes-in-cyclotomic-fields|원분체에서 소수의 분해]]의 (3)에 의해 $2$나 $5$ 위의 소 아이디얼의 노름은 $2^f$이나 $5^f$이고 $f$는 [[order-modulo-n|법 n에서의 위수]] $\operatorname{ord}_9(2)$나 $\operatorname{ord}_9(5)$이다. $2$, $2^2$, $5$는 어느 것도 법 $9$로 $1$과 합동이 아니므로 노름은 각각 $2^3$ 이상, $5^2$ 이상이다. 따라서 $3$ 위의 것만 남고, 정수환 (1)에 의해 그것은 노름이 $3$인 $(1 - \omega)\mathcal{O}_E$뿐이다.

**(6)** $n = 12$이면 $\varphi(12) = 4$이고 $s = 2$이다. [[cyclotomic-polynomial-examples|원분다항식의 예]]의 (1)에 의해 $\Phi_{12} = X^4 - X^2 + 1$이다. $\eta = \iota(2)\omega^2 - 1$로 두면
$$
\begin{aligned}
\Phi_{12}'(\omega) &= \iota(4)\omega^3 - \iota(2)\omega \\
&= \iota(2)\,\omega\,\eta, \\
\eta^2 &= \iota(4)(\omega^4 - \omega^2 + 1) - \iota(3) \\
&= -\iota(3)
\end{aligned}
$$
이다. $\operatorname{Nm}_E(\eta)^2 = \operatorname{Nm}_E(-\iota(3)) = 3^4$이므로 $|\operatorname{Nm}_E(\eta)| = 9$이다. $\omega^{12} = 1$이므로 $\operatorname{Nm}_E(\omega)^{12} = 1$이고 $|\operatorname{Nm}_E(\omega)| = 1$이다. $\operatorname{Nm}_E(\iota(2)) = 2^4$이다. 판별식 (2)의 (ii)에 의해 $1, \omega, \omega^2, \omega^3$의 판별식 $D$는 $|D| = 16 \cdot 1 \cdot 9 = 144$이다. [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)에 의해 $D = m^2 \Delta_E$인 자연수 $m$이 있으므로 $|\Delta_E| \le 144$이고
$$
\begin{aligned}
\mathsf{B}_E &\le \frac{16}{\pi^2} \cdot \frac{3}{32} \cdot 12 = \frac{18}{\pi^2} \\
&< \frac{18}{9} = 2
\end{aligned}
$$
이다.

**(7)** $n' = 3, 5, 7, 9, 11$은 홀수이므로 원분체의 (4)의 (ii)에 의해 $2n'$번째 원분체는 $n'$번째 원분체와 같은 체이다. 이것과 (1)–(6)에서 류수가 $1$이라는 것이 나온다. 류수가 $1$이면 민코프스키 한계의 (3)에 의해 정수환은 주 아이디얼 정역이고 유일 인수분해 정역이다.
:::

## 예시와 반례

:::example[$7$번째 원분체에서 $2$ 위의 소 아이디얼의 생성원]
$n = 7$이면 류수가 $1$이므로 노름이 $8$인 두 소 아이디얼도 주 아이디얼입니다. 생성원은 직접 찾을 수 있습니다. $\theta = \omega + \omega^2 + \omega^4$으로 둡시다. $1 + \omega + \cdots + \omega^6 = 0$이므로 $\omega^3 + \omega^5 + \omega^6 = -1 - \theta$이고
$$
\begin{aligned}
\theta^2 &= \theta + \iota(2)(\omega^3 + \omega^5 + \omega^6) \\
&= -\theta - \iota(2)
\end{aligned}
$$
입니다. 곧 $\theta(-1 - \theta) = \iota(2)$입니다. $\sigma_6(\theta) = \omega^6 + \omega^5 + \omega^3 = -1 - \theta$이므로 두 인수의 노름은 같고, 그 제곱이 $\operatorname{Nm}_E(\iota(2)) = 2^6$이므로 노름의 절댓값은 $8$입니다. $\iota(2)\mathcal{O}_E$는 노름이 $8$인 서로 다른 두 소 아이디얼의 곱이고 $\theta\mathcal{O}_E$와 $(1 + \theta)\mathcal{O}_E$의 곱이기도 합니다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]와 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]에 의해 이 두 주 아이디얼이 바로 그 두 소 아이디얼입니다.
:::

:::counterexample[노름이 $23$인 원소를 이차 부분체에서 고른 경우]
$n = 11$일 때 노름이 $23$인 원소를 $E$의 부분체에서 찾으면 어떻게 될까요? [[quadratic-subfield-of-cyclotomic-field|p 번째 원분체 안의 이차 수체]]의 (2)에 의해 $\sqrt{-11} \in E$입니다. $M = \iota(\mathbb{Q})(\sqrt{-11})$의 원소
$$
\beta = \iota\bigl(\tfrac{1}{2}\bigr)\bigl(\iota(9) + \sqrt{-11}\bigr)
$$
은 $X^2 - 9X + 23$을 옮긴 다항식의 근이므로 $\mathcal{O}_M$의 원소이고 $\operatorname{Nm}_M(\beta) = 23$입니다. 그러나 $\beta\mathcal{O}_E$는 소 아이디얼이 아닙니다. $[E : M] = 5$이므로 수체의 노름과 대각합의 (4)의 (i)에 의해 $\operatorname{Nm}_E(\beta) = 23^5$이고, $23$ 위의 소 아이디얼의 노름은 $23$이기 때문입니다. $\beta\mathcal{O}_E$는 $23$ 위의 소 아이디얼 다섯 개의 곱입니다(같은 것을 거듭 세어서). 노름은 어느 체에서 셈하는지에 따라 달라지므로, (4)에서는 $E$에서의 노름이 $23$인 원소가 필요합니다.
:::

## 확인 질문

:::check[$n = 11$의 한계를 $\pi > 3$만으로 어림하면 무엇을 더 해야 하는가?]
증명의 셈에서 $\pi^5 > 305.85$를 $\pi^5 > 243$으로 바꾸면 $\mathsf{B}_E < \frac{18045}{243} < 75$만 얻습니다. 그러면 노름이 $75$보다 작은 소 아이디얼을 모두 보아야 합니다. $67 = 6 \cdot 11 + 1$은 소수이고 법 $11$로 $1$과 합동이므로 $E$에서 완전히 갈라지고, $67$ 위에는 노름이 $67$인 소 아이디얼이 열 개 있습니다. 이 가운데 하나의 생성원을 더 찾아야 합니다. $\pi$를 조금 더 정밀하게 어림하면 이 일을 하지 않아도 됩니다.
:::

:::check[$n = 11$일 때 $\omega^2 - \omega - 1$의 $E$에서의 노름은 얼마인가?]
(4)의 (ii)와 같은 방법을 $g = X^2 - X - 1$에 씁니다. $\gamma$를 $g^{\iota}$의 근, $M = \iota(\mathbb{Q})(\gamma)$라 하면 구하는 노름은 $\operatorname{Nm}_M(\Phi_{11}(\gamma))$입니다. $\gamma^2 = \gamma + 1$을 거듭 쓰면 $\gamma^{11} = 89\gamma + 55$이므로 $\gamma^{11} - 1 = 54 + 89\gamma$입니다(정수 앞의 $\iota$는 줄였습니다). $1, \gamma$에 관한 행렬식으로 $\operatorname{Nm}_M(a + b\gamma) = a^2 + ab - b^2$이므로 이 수의 노름은 $2916 + 4806 - 7921 = -199$이고, $\gamma - 1$의 노름은 $1 - 1 - 1 = -1$입니다. 따라서 답은 $199$입니다. $199 = 18 \cdot 11 + 1$은 소수이고, $(\omega^2 - \omega - 1)\mathcal{O}_E$는 $199$ 위의 소 아이디얼입니다.
:::
