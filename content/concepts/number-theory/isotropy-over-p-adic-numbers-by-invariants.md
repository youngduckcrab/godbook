---
title: 불변량으로 판정하는 p진수 위의 등방
title_en: Isotropy over the p-adic Numbers by Invariants
aliases: [하세 불변량으로 하는 등방 판정, p진 이차형식의 등방 판정, isotropy criteria for quadratic forms over Q_p, values represented by p-adic quadratic forms]
kind: theorem
field: number-theory
msc: ["11E08"]
level: undergrad
summary: p진수체 위의 비퇴화 이차형식이 등방인지는 차원과 행렬식과 하세 불변량만으로 정해진다. 1차원은 언제나 비등방이고 5차원 이상은 언제나 등방이며, 2, 3, 4차원에서는 저마다 짧은 판정식이 있다. 어떤 수를 나타내는지도 같은 세 자료로 정해진다.
proof: full
requires: [prime-number, p-adic-numbers, dimension-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, values-of-binary-forms-over-p-adic-numbers, common-values-of-two-binary-forms, five-variables-over-p-adic-numbers, hasse-invariant]
sources:
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma represents_zero_iff_rk_3, Lemma represents_iff_rk_2 와 증명, blueprint/src/quadratic_forms.tex:284–314"
    checked: original
    note: "앞의 Lemma 가 (1)의 (iii)이고 뒤의 Lemma 가 (3)의 (ii)이다. 출처는 두 Lemma 를 ℝ 와 ℚ_p 에서 함께 진술한다. (1)의 (iii)의 증명에서 출처는 (−ca, −cb) = 1 을 전개하고, 이 항목은 두 변수가 −c 를 나타내는 조건을 전개한다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "represents_zero_iff_of_rank_three_diag, HasseMinkowski/RankCriteria.lean:222–239; isotropic_of_three_units, HasseMinkowski/HighRank.lean:71"
    checked: original
    note: "계수가 a, b, c 인 대각형에 대한 (1)의 (iii)의 형식 증명이다. isotropic_of_three_units 는 p 가 홀수이고 계수 셋이 가역원이면 등방이라는 것으로, 둘째 확인 질문의 끝에서 계수 셋만 쓰는 것과 같은 사실이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "5.4절 Maximal lattices, Theorem 5.31, p.71–72; 7.4절, Theorem 7.35 의 증명, p.96"
    checked: original
    note: "Theorem 5.31 은 (1)의 (v)와, 4차원의 비등방 이차형식의 행렬식이 1 이라는 것을 담는다. (1)의 (iv)의 한 부분이다. Theorem 7.35 의 증명은 세 변수가 나타내지 못하는 값의 종류를 네 변수의 행렬식으로 정하는데, (3)의 (iii)과 같은 생각이다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, p.3; 3 Proof of Theorem 1.1, p.5"
    checked: original
    note: "세 변수 대각형이 ℚ_p 에서 등방인 것은 출처의 Hasse invariant 가 (−1, −1)_p 일 때라고 증명 없이 적는다. 출처의 불변량은 이 항목의 값에 (−1, d)_p 를 곱한 것이므로 (1)의 (iii)과 같은 판정이다. 5쪽은 p 가 홀수이고 계수를 나누지 않으면 이 조건이 성립한다는 것을 쓴다."
  - ref: clark-euclidean-adc-forms
    loc: "1. Introduction, Corollary 2 앞의 설명, p.2"
    checked: original
    note: "세 제곱의 합이 홀수인 p 에서는 모든 값을, ℚ₂ 에서는 7 의 종류를 뺀 모든 값을 나타낸다고 적는다. (3)의 (iii)을 계수가 1, 1, 1 인 대각형에 쓴 결과와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]이고 $V$는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$ 위의 유한차원 벡터공간이며 $n = \dim_{\mathbb{Q}_p} V \ge 1$이다. 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. $q$는 $V$ 위의 [[nondegenerate-quadratic-form|비퇴화 이차형식]]이고, $d \in \mathbb{Q}_p^{\times}$는 $V$의 한 기저에 관한 $q$의 대칭행렬의 행렬식이며, $\mathsf{s} = \mathsf{s}_p(q)$는 [[hasse-invariant|이차형식의 하세 불변량]]이다. $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]]이고, 등방, 비등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. "제곱"은 $\mathbb{Q}_p$의 어떤 원소의 제곱이라는 뜻이다.

기저를 바꾸면 $d$에는 $\mathbb{Q}_p^{\times}$의 원소의 제곱이 곱해질 뿐이다. 그래서 아래의 조건은 모두 기저를 어떻게 잡아도 같은 조건이다. 다음이 성립한다.

1. (등방의 판정)
   - (i) $n = 1$이면 $q$는 비등방이다.
   - (ii) $n = 2$이면, $q$가 등방인 것은 정확히 $-d$가 제곱일 때이다.
   - (iii) $n = 3$이면, $q$가 등방인 것은 정확히 $(-1, -d)_p = \mathsf{s}$일 때이다.
   - (iv) $n = 4$이면, $q$가 비등방인 것은 정확히 $d$가 제곱이고 $\mathsf{s} \ne (-1, -1)_p$일 때이다. $p = 2$이면 이 조건은 $d$가 제곱이고 $\mathsf{s} = 1$이라는 것이고, $p$가 홀수이면 $d$가 제곱이고 $\mathsf{s} = -1$이라는 것이다.
   - (v) $n \ge 5$이면 $q$는 등방이다.
2. (등방은 불변량으로 정해진다) $q'$이 $\mathbb{Q}_p$ 위의 $n$차원 벡터공간 위의 비퇴화 이차형식이고 그 대칭행렬의 행렬식이 $d'$이라 하자. $d' = t^2d$인 $t \in \mathbb{Q}_p^{\times}$가 있고 $\mathsf{s}_p(q') = \mathsf{s}_p(q)$이면, $q'$이 등방인 것은 정확히 $q$가 등방일 때이다.
3. (나타내는 값) $e \in \mathbb{Q}_p^{\times}$라 하자.
   - (i) $n = 1$이면, $q$가 $e$를 나타내는 것은 정확히 $ed$가 제곱일 때이다.
   - (ii) $n = 2$이면, $q$가 $e$를 나타내는 것은 정확히 $(e, -d)_p = \mathsf{s}$일 때이다.
   - (iii) $n = 3$이면, $q$가 $e$를 나타내는 것은 정확히 $-ed$가 제곱이 아니거나 $(-1, -d)_p = \mathsf{s}$일 때이다.
   - (iv) $n \ge 4$이면 $q$는 $e$를 나타낸다.
4. (나타내는 값은 불변량으로 정해진다) $q'$이 (2)와 같으면, 모든 $e \in \mathbb{Q}_p^{\times}$에 대하여 $q'$이 $e$를 나타내는 것은 정확히 $q$가 $e$를 나타낼 때이다.
:::

:::english
Let $p$ be a prime number, let $V$ be a finite-dimensional vector space over $\mathbb{Q}_p$ with $n = \dim_{\mathbb{Q}_p} V \ge 1$, and let $q$ be a nondegenerate quadratic form on $V$. Let $d \in \mathbb{Q}_p^{\times}$ be the determinant of the symmetric matrix of $q$ with respect to a basis of $V$, and let $\mathsf{s} = \mathsf{s}_p(q)$ be the Hasse invariant. Let $(a, b)_p$ be the Hilbert symbol. "Square" means the square of an element of $\mathbb{Q}_p$.

Changing the basis multiplies $d$ by the square of an element of $\mathbb{Q}_p^{\times}$, so none of the conditions below depends on the basis. The following hold.

1. (Criteria for isotropy)
   - (i) If $n = 1$, then $q$ is anisotropic.
   - (ii) If $n = 2$, then $q$ is isotropic exactly when $-d$ is a square.
   - (iii) If $n = 3$, then $q$ is isotropic exactly when $(-1, -d)_p = \mathsf{s}$.
   - (iv) If $n = 4$, then $q$ is anisotropic exactly when $d$ is a square and $\mathsf{s} \ne (-1, -1)_p$. For $p = 2$ this means that $d$ is a square and $\mathsf{s} = 1$; for odd $p$ it means that $d$ is a square and $\mathsf{s} = -1$.
   - (v) If $n \ge 5$, then $q$ is isotropic.
2. (Isotropy is determined by the invariants) Let $q'$ be a nondegenerate quadratic form on an $n$-dimensional vector space over $\mathbb{Q}_p$ whose symmetric matrix has determinant $d'$. If $d' = t^2d$ for some $t \in \mathbb{Q}_p^{\times}$ and $\mathsf{s}_p(q') = \mathsf{s}_p(q)$, then $q'$ is isotropic exactly when $q$ is.
3. (Represented values) Let $e \in \mathbb{Q}_p^{\times}$.
   - (i) If $n = 1$, then $q$ represents $e$ exactly when $ed$ is a square.
   - (ii) If $n = 2$, then $q$ represents $e$ exactly when $(e, -d)_p = \mathsf{s}$.
   - (iii) If $n = 3$, then $q$ represents $e$ exactly when $-ed$ is not a square or $(-1, -d)_p = \mathsf{s}$.
   - (iv) If $n \ge 4$, then $q$ represents $e$.
4. (Represented values are determined by the invariants) If $q'$ is as in (2), then for every $e \in \mathbb{Q}_p^{\times}$ the form $q'$ represents $e$ exactly when $q$ does.
:::

## 직관

앞의 항목들에서는 대각형의 계수를 하나하나 보고 등방인지를 판정했습니다. 이 항목은 그 판정을 계수 대신 세 자료, 곧 차원, 제곱을 곱하는 차이를 뺀 행렬식, 하세 불변량만으로 다시 적습니다. 세 자료는 이차형식을 대각형으로 고치는 방법에 따라 달라지지 않으므로, 이차형식 자체에 대한 판정이 됩니다.

변수가 늘면 등방이 되기 쉬워집니다. 두 변수에서는 행렬식의 종류가 하나로 맞아야 등방이고, 세 변수에서는 행렬식의 종류마다 부호 하나가 맞아야 합니다. 네 변수에서는 거꾸로, 행렬식도 부호도 특별한 값일 때만 비등방입니다. 다섯 변수부터는 조건이 없습니다.

나타내는 값의 판정은 등방의 판정과 같은 내용입니다. $q$가 $e$를 나타내는 것은 계수 $-e$를 덧붙인 이차형식이 등방인 것과 같기 때문입니다. 그래서 $n$변수의 값의 문제는 $n + 1$변수의 등방 문제이고, 네 변수부터 모든 값이 나옵니다.

## 증명

:::idea
대각형으로 고쳐 앞 항목들의 판정을 쓰고, 나오는 힐베르트 기호를 쌍선형성으로 펼쳐 $d$와 $\mathsf{s}$로 모은다. 세 변수는 두 변수가 $-c$를 나타내는 조건으로, 네 변수는 두 변수씩 나눈 판정으로 다룬다.
:::

:::hint
$n = 3$에서 $(-c, -ab)_p$를 펼치면 $(-1, -abc)_p$와 $(ab, c)_p$의 곱이 됩니다.
:::

:::hint
$n = 4$에서 $abcd$가 제곱이면 $cd$와 $ab$의 비가 제곱이므로 $(ab, cd)_p = (ab, ab)_p = (ab, -1)_p$입니다.
:::

:::proof
"기호의 ($n$)", "쌍선형의 ($n$)", "공통값의 ($n$)", "하세의 ($n$)", "나타내는 값의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]], [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]], [[hasse-invariant|이차형식의 하세 불변량]], [[represented-values-and-isotropy|나타내는 값의 판정]]의 번호이다.

[[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (2)의 (ii)에 의해 $q$는 계수가 모두 $0$이 아닌 $\mathsf{q}[a_1, \dots, a_n]$과 동치이다. 등방인지와 어떤 값을 나타내는지는 [[equivalent-quadratic-forms|동치]]인 이차형식끼리 같고(등방인 이차형식과 나타내는 값의 (1)), $a_1 \cdots a_n$과 $d$의 비는 제곱이며(비퇴화 이차형식의 (3)의 (i)), $\mathsf{s} = \mathsf{s}_p(a_1, \dots, a_n)$이다. 힐베르트 기호의 값은 원소에 제곱을 곱해도 바뀌지 않으므로(기호의 (1)) $q = \mathsf{q}[a_1, \dots, a_n]$, $d = a_1 \cdots a_n$이라 해도 된다. 기호의 값은 $1$이거나 $-1$이므로 제곱하면 $1$이다.

**(1)의 증명.** (i)은 등방인 이차형식과 나타내는 값의 (5)의 (ii), (ii)는 같은 항목의 (5)의 (iv), (v)는 [[five-variables-over-p-adic-numbers|p진수 위의 다섯 변수 이차형식]]의 (1)이다.

(iii) $q = \mathsf{q}[a, b, c]$라 하자. 나타내는 값의 (2)에 의해 $q$가 등방인 것은 정확히 $\mathsf{q}[a, b]$가 $-c$를 나타낼 때이고, [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (1)에 의해 정확히 $(-c, -ab)_p = (a, b)_p$일 때이다. 쌍선형의 (1)을 거듭 쓰면
$$
\begin{aligned}
&(-c, -ab)_p \\
&= (-1, -ab)_p (c, -1)_p (c, ab)_p \\
&= (-1, -abc)_p (ab, c)_p
\end{aligned}
$$
이다. 따라서 조건은 $(-1, -d)_p (ab, c)_p = (a, b)_p$, 곧 $(-1, -d)_p = (a, b)_p (ab, c)_p$이다. 하세의 (1)의 (i)에 의해 오른쪽은 $\mathsf{s}$이다.

(iv) $q = \mathsf{q}[a, b, c, c']$이라 하자. 공통값의 (1)에서 $c$, $d$를 $-c$, $-c'$으로 바꾸어 쓰면, $q$가 비등방인 것은 정확히 $abcc' = d$가 제곱이고 $(a, b)_p \ne (-c, -c')_p$일 때이다. $d$가 제곱이라 하자. $cc'$과 $ab$의 비는 제곱이므로 쌍선형의 (1)과 기호의 (6)에 의해
$$
\begin{aligned}
&(-c, -c')_p \\
&= (-1, -1)_p (-1, cc')_p (c, c')_p \\
&= (-1, -1)_p (-1, ab)_p (c, c')_p
\end{aligned}
$$
이다. 또 하세의 (2)를 $m = r = 2$로 쓰면
$$
\begin{aligned}
\mathsf{s} &= (a, b)_p (c, c')_p (ab, cc')_p \\
&= (a, b)_p (c, c')_p (ab, ab)_p \\
&= (a, b)_p (c, c')_p (ab, -1)_p
\end{aligned}
$$
이다. 두 식에서 $(a, b)_p (-c, -c')_p = (-1, -1)_p\,\mathsf{s}$이다. 따라서 $(a, b)_p \ne (-c, -c')_p$인 것은 정확히 $\mathsf{s} \ne (-1, -1)_p$일 때이다. $(-1, -1)_p$는 $p = 2$이면 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $-1$이고, $p$가 홀수이면 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (i)에 의해 $1$이다.

**(3)의 증명.** (i) $q = \mathsf{q}[d]$이다. 등방인 이차형식과 나타내는 값의 (5)의 (ii)에 의해 $q$가 $e$를 나타내는 것은 정확히 $e = ds^2$인 $s \in \mathbb{Q}_p^{\times}$가 있을 때이다. 그러면 $ed = (ds)^2$이고, 거꾸로 $ed = t^2$이면 $t \ne 0$이고 $e = d(t/d)^2$이다.

(ii) $q = \mathsf{q}[a, b]$이면 $\mathsf{s} = (a, b)_p$, $d = ab$이므로 p진수 위의 두 변수 이차형식이 나타내는 값의 (1)이다.

(iii) $(-1, -d)_p = \mathsf{s}$이면 (1)의 (iii)에 의해 $q$가 등방이고, 공통값의 (2)의 (ii)와 (i)에 의해 $q$는 모든 $e$를 나타낸다. $(-1, -d)_p \ne \mathsf{s}$이면 $q$는 비등방이다. 공통값의 (2)의 (ii)에 의해 $q$는 $-d$를 나타내지 않고, (i)에 의해 $-d$에 제곱을 곱한 것이 아닌 원소는 모두 나타낸다. $e$에 제곱을 곱해도 나타내는지는 바뀌지 않으므로, $q$가 $e$를 나타내지 않는 것은 정확히 $e$와 $-d$의 비가 제곱일 때, 곧 $-ed$가 제곱일 때이다.

(iv) p진수 위의 다섯 변수 이차형식의 (2)이다.

**(2), (4)의 증명.** (1)과 (3)의 조건은 $n$, $d$, $\mathsf{s}$, $e$만으로 적혀 있고, $d$를 $t^2d$로 바꾸어도 제곱인지와 힐베르트 기호의 값이 바뀌지 않는다. 따라서 $q$에서의 조건과 $q'$에서의 조건은 같다.
:::

## 예시와 반례

:::example[계수가 3, 5, −7 인 대각형]
$q = \mathsf{q}[3, 5, -7]$에서 $d = -105$이고 $-d = 105$입니다. $\mathsf{s}_K(q) = (3, 5)_K (15, -7)_K$입니다. $\mathbb{Q}_3$에서 $(3, 5)_3 = \left(\frac{5}{3}\right) = -1$, $(15, -7)_3 = \left(\frac{-7}{3}\right) = \left(\frac{2}{3}\right) = -1$이므로 $\mathsf{s} = 1$입니다. $(-1, 105)_3 = \left(\frac{-1}{3}\right) = -1$이므로 $q$는 $\mathbb{Q}_3$에서 비등방입니다. $\mathbb{Q}_5$에서는 $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$, $(15, -7)_5 = \left(\frac{-7}{5}\right) = \left(\frac{3}{5}\right) = -1$이고 $(-1, 105)_5 = \left(\frac{-1}{5}\right) = 1$이므로 등방입니다.
:::

:::example[5진수에서 비등방인 네 변수]
$\mathbb{Q}_5$에서 $\mathsf{q}[1, 3, 5, 15]$는 $d = 15^2$으로 제곱입니다. $\mathsf{s} = (3, 5)_5 (15, 15)_5$이고 $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$, $(15, 15)_5 = (15, -1)_5 = \left(\frac{-1}{5}\right) = 1$이므로 $\mathsf{s} = -1$입니다. (1)의 (iv)에 의해 비등방입니다. $\mathbb{Q}_3$에서는 $(3, 5)_3 = -1$, $(15, 15)_3 = \left(\frac{-1}{3}\right) = -1$이므로 $\mathsf{s} = 1$이고 등방입니다.
:::

:::counterexample[실수체에서 네 변수의 판정]
(1)의 (iv)는 $\mathbb{R}$에서도 $d > 0$이고 $\mathsf{s}_{\mathbb{R}} \ne (-1, -1)_{\mathbb{R}}$이라는 꼴로 성립하지만, (1)의 (v)는 거짓입니다. $\mathsf{q}[1, 1, 1, 1, 1]$은 $\mathbb{R}$에서 비등방입니다. 다섯 변수부터 조건이 사라지는 것은 $p$진수체의 성질입니다.
:::

:::counterexample[불변량이 같고 등방인지가 다른 두 실수 이차형식]
(2)에서 $\mathbb{Q}_p$를 $\mathbb{R}$로 바꿀 수 없습니다. $\mathbb{R}^5$ 위의 $\mathsf{q}[1, 1, 1, 1, 1]$과 $\mathsf{q}[1, -1, -1, -1, -1]$은 행렬식이 모두 $1$이고, [[hasse-invariant|이차형식의 하세 불변량]]의 (4)에 의해 하세 불변량도 모두 $1$입니다. 앞의 것은 비등방이고 뒤의 것은 등방입니다([[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (6)).
:::

## 확인 질문

:::check[$n = 3$일 때 비등방인 $q$가 놓치는 종류는 어떻게 읽는가?]
(3)의 (iii)에 의해 $-ed$가 제곱인 $e$, 곧 $-d$와 같은 종류의 $e$입니다. 예컨대 $\mathbb{Q}_3$에서 $\mathsf{q}[3, 5, -7]$은 $105$의 종류를 놓칩니다. $105 = 3 \cdot 35$이고 $35 \equiv 2 \pmod 3$이므로 $105$의 종류는 $6$의 종류입니다.
:::

:::check[$p$가 홀수이고 $q$가 계수가 모두 $p$로 나누어떨어지지 않는 정수인 네 변수의 대각형이면 등방인가?]
등방입니다. 홀수인 소수의 힐베르트 기호의 (3)의 (i)에 의해 $\mathsf{s} = 1$이고 $(-1, -1)_p = 1$이므로 (1)의 (iv)의 조건이 깨집니다. 계수 셋만 써도 $\mathsf{s} = 1$, $(-1, -d)_p = 1$이므로 (1)의 (iii)에서 이미 등방입니다.
:::
