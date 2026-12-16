---
title: 노름 꼴로 나타나는 소수
title_en: Primes Represented by Norm Forms
aliases: [x² + y² = p, x² + 2y² = p, x² + 5y² = p, 노름 꼴, p 와 2p 가운데 정확히 하나, primes of the form x^2 + 5y^2, primes represented by norm forms]
kind: theorem
field: number-theory
msc: ["11R11", "11E25", "11R29"]
level: undergrad
summary: 류수가 1 이면 홀수인 소수 p 가 𝒪_d 의 노름의 절댓값으로 나타나는 것은 정확히 르장드르 기호 (d/p) 가 −1 이 아닐 때이고, 그래서 p = m² + n² 은 p ≡ 1 (mod 4), p = m² + 2n² 은 p ≡ 1, 3 (mod 8) 과 같다. 류수가 2 인 d = −5 에서는 5 가 아닌 홀수인 소수 p 에 대하여 (−5/p) = 1 인 것이 정확히 x² + 5y² 이 p 나 2p 가 되는 정수가 있을 때이고, 이때 둘 가운데 정확히 하나만 된다. 또 그런 p 의 제곱은 x, y 가 0 이 아닌 x² + 5y² 꼴이다.
requires: [prime-number, euclids-lemma, maximal-and-prime-ideals, ring-of-integers-of-quadratic-field, norm-and-trace-in-quadratic-field, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-norm-of-principal-ideal, multiplicativity-of-ideal-norm, cancellation-and-divisibility-of-ideals, prime-ideals-of-quadratic-integer-ring, ideal-norm-examples, splitting-of-primes, prime-ideals-are-factors-of-primes, primes-of-form-norm, legendre-symbol, legendre-symbol-of-minus-one, legendre-symbol-of-two, splitting-and-legendre-of-discriminant, ideal-class-group, finiteness-of-class-group, class-number-one-iff-pid-iff-ufd, class-group-examples-small, class-group-of-q-sqrt-minus-5, sum-of-two-squares-for-primes]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Motivation 절 alg-NT/dedekind.tex:5–62; Minkowski bound and class groups 장, 문제 절, problem alg-NT/classgrp.tex:1162–1174, problem [Korea national olympiad 2014] :1176–1194"
    checked: original
    note: "dedekind.tex 5–62행은 n = x² + 5y² 의 정수해를 찾으려면 ℤ[√−5] 에서 n 을 아이디얼로 분해하고 거기서 원소의 분해를 되찾으면 된다고 하고, t² + 5 가 법 p 로 (t + c)(t − c) 로 인수분해되면 (p) = (p, c + √−5)(p, c − √−5), 아니면 (p) 가 소 아이디얼이라는 규칙을 증명 없이 적는다. 이 항목의 (3)은 그 길을 류군의 원소가 둘이라는 것으로 끝까지 간 것이다. classgrp.tex 1162–1174행의 문제는 p ≡ 1 (mod 4) 인 소수가 a > b > 0 인 정수로 a² + b² = p 꼴로 하나뿐이라고 보이라 하고 ℚ(i) 에서 인수분해하라는 힌트를 준다. 이 항목의 (2)의 (i)은 그 존재 쪽을 류수가 1 이라는 것으로 얻은 것이다. 1176–1194행의 문제는 p ∣ k² + 5 인 홀수인 소수 p 에 대하여 p² = m² + 5n² 인 양의 정수 m, n 이 있음을 보이라 하고, 풀이는 (p) = p₁p₂ 로 쪼갠 뒤 류군의 원소가 둘이라서 p₁² 이 주 아이디얼이라는 것으로 'from this we can extract the desired factorization' 이라고만 적는다. 이 항목의 (4)가 같은 진술이고, x 와 y 가 0 이 아님을 소거로 따로 보였다. 예시 '제곱 p² 의 표현'은 그 진술을 p = 3, 7 에 쓴 것이다. 출처의 풀이는 'For p > 5' 라고 적고, p ∣ k² + 5 인 홀수인 소수에는 p = 3 도 있다(k = 1). 이 항목의 (4)는 p = 3 도 포함한다(3² = 2² + 5·1²)."
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1, p.117; Theorem 5.7.1 의 증명, p.119–120; 연습문제 5.10, p.122"
    checked: original
    note: "Theorem 5.7.1 은 자연수가 두 제곱수의 합인 조건을 적고, 증명은 p ≡ 1 (mod 4) 인 소수가 두 제곱수의 합임을 −1 이 법 p 의 제곱수라는 것과 연분수의 보조정리(Lemma 5.7.5)로 보인다. 이 항목의 (2)의 (i)은 같은 소수에 대한 같은 진술을 류수가 1 이라는 것으로 얻는다. 연습문제 5.10 은 홀수인 소수 p 에 대하여 p ≡ 1, 3 (mod 8) 인 것이 정확히 p = x² + 2y² 인 정수 x, y 가 있을 때임을 보이라 하고, 이 항목의 (2)의 (ii)가 같은 진술이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 류군 계산의 아이디얼 등식과 노름 꼴 진술의 작은 경우를 다시 따졌다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것이다. "관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다. "$R$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (1)의 것이고, 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이며, 류수 $|\operatorname{Cl}_d|$는 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 것이다. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다.

1. (류수가 $1$일 때) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $|\operatorname{Cl}_d| = 1$이며 $p$가 홀수인 [[prime-number|소수]]라 하자. $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있는 것은 정확히 $\left(\frac{d}{p}\right) \ne -1$일 때이다. 특히 $p \nmid d$이면 정확히 $\left(\frac{d}{p}\right) = 1$일 때이다. 이 조건은, $d \equiv 2, 3 \pmod 4$이면 $|m^2 - dn^2| = p$인 정수 $m$, $n$이 있다는 것과 같고, $d \equiv 1 \pmod 4$이면 $|(2m + n)^2 - dn^2| = 4p$인 정수 $m$, $n$이 있다는 것과 같다.
2. ($d = -1, -2$) $p$가 홀수인 소수라 하자.
   - (i) $m^2 + n^2 = p$인 정수 $m$, $n$이 있는 것은 정확히 $p \equiv 1 \pmod 4$일 때이다.
   - (ii) $m^2 + 2n^2 = p$인 정수 $m$, $n$이 있는 것은 정확히 $p \equiv 1 \pmod 8$이거나 $p \equiv 3 \pmod 8$일 때이다.
3. ($d = -5$) $p$가 홀수인 소수이고 $p \ne 5$라 하자.
   - (i) $\left(\frac{-5}{p}\right) = 1$인 것은 정확히 $x^2 + 5y^2 = p$이거나 $x^2 + 5y^2 = 2p$인 정수 $x$, $y$가 있을 때이다.
   - (ii) $\left(\frac{-5}{p}\right) = 1$이면 두 방정식 $x^2 + 5y^2 = p$와 $x^2 + 5y^2 = 2p$ 가운데 정확히 하나가 정수해를 갖는다. 앞의 것이 정수해를 갖는 것은 정확히 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼이 모두 주 아이디얼일 때이다.
4. (제곱) $p$가 홀수인 소수이고 $p \ne 5$이며 $\left(\frac{-5}{p}\right) = 1$이면, $p^2 = x^2 + 5y^2$이고 $x \ne 0$, $y \ne 0$인 정수 $x$, $y$가 있다.
:::

:::english
$\iota$, the convention of writing rationals in complex position, $\sigma_d$, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field, and the norm $[\mathcal{O}_d : I]$ of an ideal is as in the entry on the norm of an ideal. "Inert" and "the prime below $R$" are as in the entry on splitting of primes, the Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry of that name, and the class number $|\operatorname{Cl}_d|$ is as in the entry on finiteness of the class group. Prime ideals are as in the entry on maximal and prime ideals.

1. (Class number one) Let $d$ be a squarefree integer other than $1$ with $|\operatorname{Cl}_d| = 1$, and let $p$ be an odd prime. There is $\alpha \in \mathcal{O}_d$ with $|\operatorname{Nm}_d(\alpha)| = p$ exactly when $\left(\frac{d}{p}\right) \ne -1$; in particular, if $p \nmid d$, exactly when $\left(\frac{d}{p}\right) = 1$. This condition says that there are integers $m$, $n$ with $|m^2 - dn^2| = p$ if $d \equiv 2, 3 \pmod 4$, and with $|(2m + n)^2 - dn^2| = 4p$ if $d \equiv 1 \pmod 4$.
2. ($d = -1, -2$) Let $p$ be an odd prime.
   - (i) There are integers $m$, $n$ with $m^2 + n^2 = p$ exactly when $p \equiv 1 \pmod 4$.
   - (ii) There are integers $m$, $n$ with $m^2 + 2n^2 = p$ exactly when $p \equiv 1$ or $p \equiv 3 \pmod 8$.
3. ($d = -5$) Let $p$ be an odd prime with $p \ne 5$.
   - (i) $\left(\frac{-5}{p}\right) = 1$ exactly when there are integers $x$, $y$ with $x^2 + 5y^2 = p$ or $x^2 + 5y^2 = 2p$.
   - (ii) If $\left(\frac{-5}{p}\right) = 1$, exactly one of the equations $x^2 + 5y^2 = p$ and $x^2 + 5y^2 = 2p$ has an integer solution. The first one does exactly when every nonzero prime ideal with $p$ below it is principal.
4. (Squares) If $p$ is an odd prime, $p \ne 5$ and $\left(\frac{-5}{p}\right) = 1$, then there are integers $x$, $y$ with $x \ne 0$, $y \ne 0$ and $p^2 = x^2 + 5y^2$.
:::

## 직관

"어떤 소수가 $x^2 + dy^2$ 꼴인가"는 $\mathcal{O}_d$에서 $p$의 노름을 갖는 원소가 있는가의 물음입니다. 이 강의는 이 물음을 두 단계로 나누었습니다. $p$ 위에 노름이 $p$인 소 아이디얼이 있는가는 $p$가 관성이 아닌가의 문제이고, $p$가 홀수이면 르장드르 기호로 판정됩니다. 그 소 아이디얼이 주 아이디얼인가는 류군의 문제입니다.

류수가 $1$이면 둘째 단계가 저절로 통과되므로 르장드르 기호 하나로 답이 나옵니다. $d = -1$이면 페르마의 두 제곱수 정리이고, $d = -2$이면 $\left(\frac{-2}{p}\right)$를 $p$를 $8$로 나눈 나머지로 가르는 판정이 그대로 답이 됩니다.

류수가 $2$인 $d = -5$에서는 둘째 단계에서 갈립니다. $p$ 위의 소 아이디얼 $\mathfrak{P}$가 주 아이디얼이면 $p = x^2 + 5y^2$이고, 아니면 [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (4)에 의해 $P\mathfrak{P}$가 주 아이디얼이 되어 그 생성원의 노름이 $2p$입니다. 예컨대 $p = 3$과 $7$은 $\left(\frac{-5}{p}\right) = 1$이지만 $x^2 + 5y^2$으로 나타나지 않고, 그 대신 $6 = 1^2 + 5 \cdot 1^2$, $14 = 3^2 + 5 \cdot 1^2$입니다.

## 증명

:::idea
(1)은 [[class-number-one-iff-pid-iff-ufd|류수가 1 일 조건]]의 (3)과 [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]]의 (3)을 잇고, (2)는 그것을 $d = -1, -2$에 쓴다. (3)은 $p$ 위의 소 아이디얼 $\mathfrak{P}$가 주 아이디얼인지로 나누어, 주 아이디얼이 아니면 $P\mathfrak{P}$의 생성원을 쓴다. 거꾸로 노름이 $2p$인 원소 $\alpha$가 있으면 $\alpha$가 $P$에 들어 $\alpha\mathcal{O}_{-5} = PL$로 쪼개지고, $L$이 $p$ 위의 소 아이디얼이 된다. (4)는 $\mathfrak{P}^2$의 생성원이다.
:::

:::hint
$\alpha\,\sigma_{-5}(\alpha) = \iota(2p)$는 $P$의 원소이고, $P$는 소 아이디얼이며 $\sigma_{-5}(P) = P$입니다.
:::

:::proof
줄여서 "류수 $1$"은 [[class-number-one-iff-pid-iff-ufd|류수가 1 일 조건]], "기호로 가르기"는 [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]], "노름 원소"는 [[primes-of-form-norm|노름의 절댓값이 소수인 원소]], "분해에서 나온다"는 [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]], "류군"은 [[ideal-class-group|아이디얼 류군]], "$d = -5$의 류군"은 [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]이다.

**(1)** 류수 $1$의 (3)에 의해 $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha$가 있는 것은 정확히 $p$가 관성이 아닐 때이고, 기호로 가르기의 (3)에 의해 $p$가 관성인 것은 정확히 $\left(\frac{d}{p}\right) = -1$일 때이다. 따라서 첫 문장이 성립한다. $p \nmid d$이면 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{d}{p}\right)$는 $0$이 아니므로, $-1$이 아닌 것은 정확히 $1$인 것이다. 마지막 문장은 노름 원소의 (3)이다.

**(2)** [[class-group-examples-small|류수가 1 인 이차 수체의 예]]의 (1)에 의해 $|\operatorname{Cl}_{-1}| = |\operatorname{Cl}_{-2}| = 1$이고, 홀수인 소수 $p$는 $-1$도 $-2$도 나누지 않는다. $-1 \equiv 3$이고 $-2 \equiv 2 \pmod 4$이므로 (1)에 의해 $|m^2 + n^2| = p$인 정수가 있는 것은 정확히 $\left(\frac{-1}{p}\right) = 1$일 때이고, $|m^2 + 2n^2| = p$인 정수가 있는 것은 정확히 $\left(\frac{-2}{p}\right) = 1$일 때이다. $m^2 + n^2$과 $m^2 + 2n^2$은 $0$ 이상이므로 절댓값을 뗄 수 있다. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 4$일 때이고, [[legendre-symbol-of-two|2의 르장드르 기호]]의 (4)에 의해 $\left(\frac{-2}{p}\right) = 1$인 것은 정확히 $p \equiv 1$이거나 $p \equiv 3 \pmod 8$일 때이다.

**(3)과 (4)의 준비.** 이제 $d = -5$이고, $P$는 아이디얼 $(2, 1 + \sqrt{-5})$이다. 아이디얼은 모두 $\mathcal{O}_{-5}$의 아이디얼이다. $-5 \equiv 3 \pmod 4$이므로 $\mathcal{O}_{-5}$의 원소는 정수 $x$, $y$로 $x + y\sqrt{-5}$라 쓰이고, [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (1)에 의해 그 노름은 $x^2 + 5y^2$로 $0$ 이상이다. [[ideal-norm-examples|아이디얼 노름의 예]]의 (1)과 (2)에 의해 $P$는 노름이 $2$인 극대 아이디얼이고 $\sigma_{-5}(P) = P$이며 주 아이디얼이 아니다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (4)에 의해 $P$는 소 아이디얼이다.

먼저 두 보조 사실을 보인다.

(가) $p$가 관성이 아니고 $\mathfrak{P}$가 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼이면, $\mathfrak{P}$가 주 아이디얼일 때 $x^2 + 5y^2 = p$인 정수가 있고, 주 아이디얼이 아닐 때 $x^2 + 5y^2 = 2p$인 정수가 있다.

분해에서 나온다의 (3)의 (i)에 의해 $[\mathcal{O}_{-5} : \mathfrak{P}] = p$이다. $\mathfrak{P} = \beta\mathcal{O}_{-5}$이면 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{-5}(\beta)| = p$이고, $\beta = x + y\sqrt{-5}$로 쓰면 노름이 $0$ 이상이므로 $x^2 + 5y^2 = p$이다. $\mathfrak{P}$가 주 아이디얼이 아니면 $d = -5$의 류군의 (4)에 의해 $P\mathfrak{P}$는 주 아이디얼이고, $\{0\}$이 아니므로 $P\mathfrak{P} = \alpha\mathcal{O}_{-5}$인 $0$이 아닌 $\alpha$가 있다. [[multiplicativity-of-ideal-norm|아이디얼 노름의 곱셈성]]의 (1)과 주 아이디얼의 노름의 (1)에 의해 $|\operatorname{Nm}_{-5}(\alpha)| = 2p$이고, 같은 방식으로 $x^2 + 5y^2 = 2p$이다.

(나) $\alpha \in \mathcal{O}_{-5}$이고 $\operatorname{Nm}_{-5}(\alpha) = 2p$이면, $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 $L$로서 $\alpha\mathcal{O}_{-5} = PL$인 것이 있다. 특히 $p$는 관성이 아니다.

$\alpha \ne 0$이다. $\iota(2)$는 $P$의 생성원이므로 $P$에 들고, $\alpha\,\sigma_{-5}(\alpha) = \iota(2p) = \iota(2)\,\iota(p)$도 $P$에 든다. $P$가 소 아이디얼이므로 $\alpha \in P$이거나 $\sigma_{-5}(\alpha) \in P$이다. 뒤의 경우에는 [[conjugate-ideal|켤레 아이디얼]]의 정의에 의해 $\alpha = \sigma_{-5}(\sigma_{-5}(\alpha)) \in \sigma_{-5}(P) = P$이다. 어느 경우에나 $\alpha \in P$이고 $\alpha\mathcal{O}_{-5} \subseteq P$이다. [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $\alpha\mathcal{O}_{-5} = PL$인 아이디얼 $L$이 있고, (2)의 (i)에 의해 $L \ne \{0\}$이다. 곱셈성의 (2)와 주 아이디얼의 노름의 (1)에 의해 $2p = 2\,[\mathcal{O}_{-5} : L]$이므로 $[\mathcal{O}_{-5} : L] = p$이다. [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 $L$은 소 아이디얼이고 그 아래의 소수는 $p$이며, 분해에서 나온다의 (3)의 (i)에 의해 $p$는 관성이 아니다.

**(3)** (i) $\left(\frac{-5}{p}\right) = 1$이라 하자. 기호로 가르기의 (2)에 의해 $p$는 갈라지므로 관성이 아니고, 분해에서 나온다의 (2)에 의해 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 $\mathfrak{P}$가 있다. (가)에 의해 $x^2 + 5y^2$이 $p$나 $2p$인 정수가 있다.

거꾸로 $x^2 + 5y^2 = p$인 정수가 있으면 $\beta = x + y\sqrt{-5}$는 $\operatorname{Nm}_{-5}(\beta) = p$이므로 노름 원소의 (1)에 의해 $p$는 관성이 아니다. $x^2 + 5y^2 = 2p$인 정수가 있으면 $\alpha = x + y\sqrt{-5}$에 (나)를 써서 $p$는 관성이 아니다. 어느 경우에나 기호로 가르기의 (3)에 의해 $\left(\frac{-5}{p}\right) \ne -1$이고, $p \nmid -5$이므로 르장드르 기호의 (1)에 의해 $\left(\frac{-5}{p}\right) = 1$이다.

(ii) $\left(\frac{-5}{p}\right) = 1$이라 하자. (i)에 의해 두 방정식 가운데 적어도 하나는 정수해를 갖는다. 둘 다 정수해를 가진다고 하자. $\operatorname{Nm}_{-5}(\beta) = p$인 $\beta$가 있으므로 노름 원소의 (1)의 (i)에서 (iii)으로 가는 방향에 의해 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼은 모두 주 아이디얼이다. $\operatorname{Nm}_{-5}(\alpha) = 2p$인 $\alpha$도 있으므로 (나)의 $L$로 $\alpha\mathcal{O}_{-5} = PL$이고, $L$은 주 아이디얼이다. 류군의 (4)와 (2)에 의해
$$
[\mathcal{O}_{-5}] = [\alpha\mathcal{O}_{-5}] = [P]\,[L] = [P]
$$
이고, 류군의 (2)에 의해 $P$가 주 아이디얼이 되어 어긋난다. 따라서 정확히 하나가 정수해를 갖는다.

뒷문장을 보자. $p$는 관성이 아니다. $x^2 + 5y^2 = p$의 정수해가 있는 것은 노름이 $p$인 원소가 있다는 것이고, 노름이 $0$ 이상이므로 $|\operatorname{Nm}_{-5}(\beta)| = p$인 $\beta$가 있다는 것이다. 노름 원소의 (1)의 (i)과 (iii)이 동치이므로 이것은 정확히 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼이 모두 주 아이디얼일 때이다.

**(4)** 기호로 가르기의 (2)에 의해 $p$는 갈라지므로, 갈라짐의 정의에 의해 $\sigma_{-5}(\mathfrak{P}) \ne \mathfrak{P}$이고 $\iota(p)\mathcal{O}_{-5} = \mathfrak{P}\,\sigma_{-5}(\mathfrak{P})$인 $\{0\}$이 아닌 소 아이디얼 $\mathfrak{P}$가 있다. 분해에서 나온다의 (2)에 의해 $\mathfrak{P}$ 아래의 소수는 $p$이고, (3)의 (i)에 의해 $[\mathcal{O}_{-5} : \mathfrak{P}] = p$이다. $d = -5$의 류군의 (4)에 의해 $\mathfrak{P}^2$은 주 아이디얼이므로 $\mathfrak{P}^2 = \alpha\mathcal{O}_{-5}$인 $0$이 아닌 $\alpha = x + y\sqrt{-5}$가 있고, 곱셈성의 (1)과 주 아이디얼의 노름의 (1)에 의해 $x^2 + 5y^2 = p^2$이다.

$y = 0$이라 하자. $x^2 = p^2$이므로 $x = p$이거나 $x = -p$이고, $-1 \in \mathcal{O}_{-5}$이므로 어느 경우에나 $\alpha\mathcal{O}_{-5} = \iota(p)\mathcal{O}_{-5}$이다. 그러면 $\mathfrak{P}\,\mathfrak{P} = \mathfrak{P}\,\sigma_{-5}(\mathfrak{P})$이고, 아이디얼의 소거와 나눔의 (1)의 (ii)에 의해 $\mathfrak{P} = \sigma_{-5}(\mathfrak{P})$가 되어 어긋난다. 따라서 $y \ne 0$이다.

$x = 0$이라 하자. $5y^2 = p^2$이므로 $5 \mid p \cdot p$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $5 \mid p$이다. $p$는 소수이고 $5 \ne 1$이므로 $p = 5$가 되어 가정과 어긋난다. 따라서 $x \ne 0$이다.
:::

## 예시와 반례

:::example[d = −5 에서 50 보다 작은 소수]
$5$가 아닌 홀수인 소수 $p < 50$에서 (3)을 봅시다. $\left(\frac{-5}{p}\right) = 1$인 것은 $p = 3, 7, 23, 29, 41, 43, 47$이고, 나머지 $11, 13, 17, 19, 31, 37$에서는 $-1$입니다. 앞의 일곱 소수를 두 방정식으로 나누면 다음과 같습니다.

- $x^2 + 5y^2 = p$: $29 = 3^2 + 5 \cdot 2^2$, $41 = 6^2 + 5 \cdot 1^2$.
- $x^2 + 5y^2 = 2p$: $6 = 1^2 + 5 \cdot 1^2$, $14 = 3^2 + 5 \cdot 1^2$, $46 = 1^2 + 5 \cdot 3^2$, $86 = 9^2 + 5 \cdot 1^2$, $94 = 7^2 + 5 \cdot 3^2$.

(3)의 (ii)에 의해 각 소수는 정확히 한 줄에 듭니다. 예컨대 $p = 7$이면 $x^2 + 5y^2 = 7$은 $|y| \le 1$이어야 하고 $x^2$이 $7$이나 $2$가 되어야 해서 해가 없고, $p = 29$이면 $58 = x^2 + 5y^2$은 $|y| \le 3$에서 $x^2$이 $58, 53, 38, 13$ 가운데 하나여야 해서 해가 없습니다. $\left(\frac{-5}{p}\right) = -1$인 $p = 11$에서는 $11 - 5y^2 \in \{11, 6\}$, $22 - 5y^2 \in \{22, 17, 2\}$가 모두 제곱수가 아니어서 어느 방정식도 해가 없습니다.
:::

:::example[제곱 p² 의 표현]
(4)를 $p = 3$과 $p = 7$에 쓰면 $9 = 2^2 + 5 \cdot 1^2$, $49 = 2^2 + 5 \cdot 3^2$입니다. $p = 7$이면 [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 확인 질문 '예시의 R 에서 R² 은 주 아이디얼인가?'의 $R^2 = (2 + 3\sqrt{-5})\mathcal{O}_{-5}$가 증명의 $\mathfrak{P}^2 = \alpha\mathcal{O}_{-5}$이고, $\alpha = 2 + 3\sqrt{-5}$의 좌표가 $(x, y) = (2, 3)$입니다. $7$ 자신은 $x^2 + 5y^2$ 꼴이 아니지만 $7^2$은 그 꼴입니다.
:::

:::counterexample[d = −5 에서 르장드르 기호만으로는 갈리지 않는 3 과 29]
류수가 $2$인 $d = -5$에서는 (1)처럼 르장드르 기호만으로 "$p = x^2 + 5y^2$인가"를 판정할 수 없습니다. $\left(\frac{-5}{3}\right)$와 $\left(\frac{-5}{29}\right)$는 둘 다 $1$입니다($-5 \equiv 1 = 1^2 \pmod 3$이고, $-5 \equiv 24 = 2^2 \cdot 6 \pmod{29}$이며 $6^{14} \equiv 1 \pmod{29}$이므로 [[legendre-symbol|르장드르 기호]]의 (2), (3), (5)에 의해 $\left(\frac{-5}{29}\right) = \left(\frac{6}{29}\right) = 1$). 그런데 $29 = 3^2 + 5 \cdot 2^2$은 그 꼴이고, $3$은 $x^2 + 5y^2$의 값 $0, 1, 4, 5, 6, \dots$ 가운데 없어서 그 꼴이 아닙니다. 두 소수를 가르는 것은 그 위의 소 아이디얼이 주 아이디얼인지, 곧 그 류가 $[\mathcal{O}_{-5}]$인지 $[P]$인지입니다.
:::

## 확인 질문

:::check[(2)의 (i)은 페르마의 두 제곱수 정리와 같은 말인가?]
홀수인 소수에서는 같습니다. 환론 2 의 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 (1)은 소수 $p$가 두 제곱수의 합인 것이 정확히 $p = 2$이거나 $p \equiv 1 \pmod 4$일 때라고 말하고, 홀수인 $p$로 좁히면 (2)의 (i)입니다. 그 항목은 가우스 정수의 기약원으로 증명하고, 이 항목은 $|\operatorname{Cl}_{-1}| = 1$과 르장드르 기호로 얻습니다.
:::

:::check[x² + 5y² = 2p 의 해가 있으면 x 와 y 는 홀수인가?]
그렇습니다. $2p$는 짝수이므로 $x^2 + 5y^2 \equiv x^2 + y^2 \equiv x + y \pmod 2$에서 $x$와 $y$의 홀짝이 같습니다. 둘 다 짝수이면 $4 \mid x^2 + 5y^2 = 2p$가 되어 $2 \mid p$인데 $p$는 홀수입니다. 따라서 둘 다 홀수입니다.
:::
