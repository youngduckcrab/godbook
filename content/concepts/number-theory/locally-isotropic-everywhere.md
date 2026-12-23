---
title: 모든 곳에서 국소 등방인 이차형식
title_en: Everywhere Locally Isotropic Quadratic Forms
aliases: [모든 곳에서 국소 등방, 국소 등방, everywhere locally isotropic, locally isotropic quadratic form]
kind: definition
field: number-theory
msc: ["11E12", "11E08"]
level: undergrad
summary: 유리수 위의 이차형식이 실수와 모든 소수의 p진수에서 등방일 때 모든 곳에서 국소 등방이라 한다. 유리수에서 등방이면 모든 곳에서 국소 등방이고, 변수가 셋 이하이면 거꾸로도 성립한다. 변수가 셋 이상인 정수 계수의 대각형은 실수와 2, 그리고 처음 세 계수를 나누는 홀수인 소수만 살피면 된다.
requires: [prime-number, rational-numbers-field, p-adic-numbers, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, isotropic-quadratic-form, legendre-symbol, squares-in-p-adic-numbers, sqrt2-is-irrational, local-solvability, ternary-form-with-unit-coefficients, local-global-for-ternary-diagonal-forms]
sources:
  - ref: hasse-principle-blueprint
    loc: "Hasse--Minkowski 절, 첫 부분과 Definition everywhere_locally_isotropic, blueprint/src/quadratic_forms.tex:314–329; Theorem HM_of_degenerate, 341–350; Lemma ev_loc_isotr_of_isotr, 354–363; Lemma isotr_of_rk_one, 400–409; Lemma isotr_of_rk_two, 411–422; Lemma isotr_of_rk_three, 424–444"
    checked: original
    note: "출처의 정의는 소수 전체에 기호 ∞ 를 더한 집합의 모든 v 에서 f_v 가 등방이라는 것이고, 이 항목은 실수와 소수를 나누어 적는다. (1)의 (i), (4), (6)은 출처의 보조정리들에 있다. 두 변수에서 출처는 소수마다 지수가 짝수라는 것으로 유리수의 제곱을 얻고, 이 항목은 그 논법을 담은 '국소에서 풀린다는 것'의 (2)를 인용한다. 세 변수에서 출처는 절댓값의 합에 관한 귀납을 쓰고, 이 항목은 르장드르 정리에서 얻은 앞 강의의 정리를 인용한다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "isotropic_weightedSumSquares_three_units, isotropic_of_three_units, HasseMinkowski/HighRank.lean:36–122"
    checked: original
    note: "홀수인 소수에서 계수 셋이 가역원이면 대각형이 등방이라는 (7)의 (i)과 같은 진술이다. 출처는 힐베르트 기호의 값으로 세 변수의 해를 얻는다. 이 항목은 앞 강의의 정리를 인용한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1 의 가정과 증명의 n = 2, 3 인 부분, p.73–74"
    checked: original
    note: "출처는 유리수체 대신 수체와 함수체에서 모든 비자명한 값매김의 완비화에서 등방이라는 가정을 쓴다. 유리수체에서는 이 항목의 정의가 된다. n = 2 에서 모든 완비화에서 제곱이면 제곱이라는 것을 쓰는 것이 (6)의 (ii)와 같다. n = 3 에서는 이차 확대의 노름에 관한 정리를 인용한다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "EverywhereLocallyIsotropic, isotropic_everywhereLocallyIsotropic, HasseMinkowski/Locally.lean:96–105; isotropic_of_rank_one, HasseMinkowski/RankTwo.lean:71–86; isotropic_of_rank_two, 146–205; isotropic_of_rank_three', HasseMinkowski/Legendre.lean:659–665; isotropic_of_radical_ne_bot, HasseMinkowski/Main.lean:46–52"
    checked: original
    note: "정의와 (1)의 (i), (6), (4)의 첫 결론의 형식 증명이다. 출처의 정의도 실수와 소수를 나누어 적는다. 두 변수에서는 모든 소수의 지수가 짝수인 0 이상의 유리수가 제곱이라는 것을 쓴다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Theorem 1–3, Example 1, 2, p.2–3; Exercise 1–4, p.5"
    checked: original
    note: "출처는 이차의 동차다항식이 모든 소수 거듭제곱을 법으로 하는 원시해와 0 이 아닌 실수해를 가질 때 locally solvable 이라 부르고, Theorem 3 에서 이것을 p진수의 말로 고친다. Example 2 는 두 변수의 경우를 홀수인 소수마다 제곱인 정수가 제곱이라는 가우스의 정리에서 얻고, Exercise 4 는 세 변수의 경우를 르장드르 정리에서 얻게 한다. (6)의 (ii)와 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $q$는 $\mathbb{Q}^n$ 위의 이차형식이며 $e$는 $0$이 아닌 [[rational-numbers-field|유리수]]이다. 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화와 퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방, 비등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. $K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이고, $q_K$는 [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (5)의 $q_{\mathbb{R}}$ 또는 $q_{\mathbb{Q}_p}$이다.

**국소 등방.** $q_K$가 등방일 때 **$q$가 $K$에서 등방**이라 하고, $q_K$가 ($K$에서 읽은) $e$를 나타낼 때 **$q$가 $K$에서 $e$를 나타낸다**고 한다. $\mathbb{Q}$에서 등방이라거나 $\mathbb{Q}$에서 $e$를 나타낸다는 것은 $q$ 자신에 관한 말이다. **모든 곳**이란 $\mathbb{R}$와, 모든 소수 $p$의 $\mathbb{Q}_p$를 뜻한다. $q$가 **모든 곳에서 국소 등방**(everywhere locally isotropic)인 것은 정확히 $q$가 $\mathbb{R}$에서 등방이고 모든 소수 $p$에 대하여 $\mathbb{Q}_p$에서 등방일 때이다. $q$가 **모든 곳에서 $e$를 나타낸다**는 것은 정확히 $q$가 $\mathbb{R}$에서 $e$를 나타내고 모든 소수 $p$에 대하여 $\mathbb{Q}_p$에서 $e$를 나타낸다는 뜻이다.

다음이 성립한다.

1. ($\mathbb{Q}$에서 모든 곳으로)
   - (i) $q$가 $\mathbb{Q}$에서 등방이면 $q$는 모든 곳에서 국소 등방이다.
   - (ii) $q$가 $\mathbb{Q}$에서 $e$를 나타내면 $q$는 모든 곳에서 $e$를 나타낸다.
2. (동치와 스칼라배) $r$이 $\mathbb{Q}^n$ 위의 이차형식이고 $q$와 ($\mathbb{Q}$ 위에서) 동치이며 $c$가 $0$이 아닌 유리수라 하자. 각각의 $K$에서, $q$가 등방인 것과 $r$이 등방인 것과 $cq$가 등방인 것은 서로 같은 조건이고, $q$가 $e$를 나타내는 것과 $r$이 $e$를 나타내는 것은 같은 조건이다. $\mathbb{Q}$에서도 그렇다.
3. (정수 계수) $q$가 비퇴화이면, $q$와 ($\mathbb{Q}$ 위에서) 동치인 $\mathsf{q}[a_1, \dots, a_n]$이고 $a_1, \dots, a_n$이 모두 $0$이 아닌 정수인 것이 있다.
4. (퇴화) $q$가 퇴화하면 $q$는 $\mathbb{Q}$에서 등방이고 모든 곳에서 국소 등방이다.
5. (세 변수의 방정식) $a$, $b$, $c$가 $0$이 아닌 유리수이고 $L$이 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$라 하자. $\mathsf{q}[a, b, c]$가 $L$에서 등방인 것은 정확히 방정식 $ax^2 + by^2 + cz^2 = 0$이 [[local-solvability|국소에서 풀린다는 것]]의 뜻으로 $L$에서 풀릴 때이다. 따라서 $\mathsf{q}[a, b, c]$가 모든 곳에서 국소 등방인 것은 정확히 이 방정식이 모든 곳에서 국소에서 풀릴 때이다.
6. (세 변수 이하의 국소–대역 원리)
   - (i) $n = 1$이면, $q$가 $\mathbb{Q}$에서 등방인 것은 정확히 $q$가 영함수일 때이고, 어느 $K$에서나 $q$가 $K$에서 등방인 것도 정확히 $q$가 영함수일 때이다.
   - (ii) $n = 2$이거나 $n = 3$이면, $q$가 $\mathbb{Q}$에서 등방인 것은 정확히 $q$가 모든 곳에서 국소 등방일 때이다. (i)에 의해 $n = 1$일 때도 그렇다.
7. (유한 개의 곳) $n \ge 3$이고 $a_1, \dots, a_n$이 $0$이 아닌 정수이며 $q = \mathsf{q}[a_1, \dots, a_n]$이라 하자.
   - (i) 홀수인 소수 $p$가 $a_1a_2a_3$을 나누지 않으면 $q$는 $\mathbb{Q}_p$에서 등방이다.
   - (ii) $q$가 모든 곳에서 국소 등방인 것은 정확히, $q$가 $\mathbb{R}$와 $\mathbb{Q}_2$에서 등방이고 $a_1a_2a_3$을 나누는 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 등방일 때이다. 이런 소수는 유한 개이다.
:::

:::english
Let $n$ be a natural number, let $q$ be a quadratic form on $\mathbb{Q}^n$, and let $e$ be a nonzero rational number. Quadratic forms, equivalence, nondegenerate and degenerate forms, diagonal forms $\mathsf{q}[a_1, \dots, a_n]$, and the words isotropic, anisotropic and "represents" are those of the entries on these notions. Let $K$ be $\mathbb{R}$ or the field $\mathbb{Q}_p$ for some prime $p$, and let $q_K$ be the form $q_{\mathbb{R}}$ or $q_{\mathbb{Q}_p}$ of item (5) of the entry on base change of quadratic forms.

We say that **$q$ is isotropic over $K$** if $q_K$ is isotropic, and that **$q$ represents $e$ over $K$** if $q_K$ represents $e$ (read in $K$). Being isotropic over $\mathbb{Q}$ and representing $e$ over $\mathbb{Q}$ are statements about $q$ itself. **Everywhere** refers to $\mathbb{R}$ and to $\mathbb{Q}_p$ for all primes $p$. The form $q$ is **everywhere locally isotropic** if and only if $q$ is isotropic over $\mathbb{R}$ and over $\mathbb{Q}_p$ for every prime $p$. That $q$ **represents $e$ everywhere** means precisely that $q$ represents $e$ over $\mathbb{R}$ and over $\mathbb{Q}_p$ for every prime $p$.

The following hold.

1. (From $\mathbb{Q}$ to everywhere)
   - (i) If $q$ is isotropic over $\mathbb{Q}$, then $q$ is everywhere locally isotropic.
   - (ii) If $q$ represents $e$ over $\mathbb{Q}$, then $q$ represents $e$ everywhere.
2. (Equivalence and scalar multiples) Let $r$ be a quadratic form on $\mathbb{Q}^n$ equivalent to $q$ (over $\mathbb{Q}$), and let $c$ be a nonzero rational number. For each $K$, the conditions that $q$ is isotropic, that $r$ is isotropic and that $cq$ is isotropic are the same, and the conditions that $q$ represents $e$ and that $r$ represents $e$ are the same. The same holds over $\mathbb{Q}$.
3. (Integer coefficients) If $q$ is nondegenerate, then $q$ is equivalent (over $\mathbb{Q}$) to some $\mathsf{q}[a_1, \dots, a_n]$ in which $a_1, \dots, a_n$ are all nonzero integers.
4. (Degenerate forms) If $q$ is degenerate, then $q$ is isotropic over $\mathbb{Q}$ and everywhere locally isotropic.
5. (Equations in three variables) Let $a$, $b$, $c$ be nonzero rational numbers, and let $L$ be $\mathbb{Q}$, $\mathbb{R}$, or $\mathbb{Q}_p$ for some prime $p$. Then $\mathsf{q}[a, b, c]$ is isotropic over $L$ if and only if the equation $ax^2 + by^2 + cz^2 = 0$ is solvable in $L$ in the sense of the entry on local solvability. Hence $\mathsf{q}[a, b, c]$ is everywhere locally isotropic if and only if this equation is everywhere locally solvable.
6. (The local–global principle in at most three variables)
   - (i) If $n = 1$, then $q$ is isotropic over $\mathbb{Q}$ if and only if $q$ is the zero function, and for every $K$, $q$ is isotropic over $K$ if and only if $q$ is the zero function.
   - (ii) If $n = 2$ or $n = 3$, then $q$ is isotropic over $\mathbb{Q}$ if and only if $q$ is everywhere locally isotropic. By (i) this also holds for $n = 1$.
7. (Finitely many places) Let $n \ge 3$, let $a_1, \dots, a_n$ be nonzero integers, and let $q = \mathsf{q}[a_1, \dots, a_n]$.
   - (i) If an odd prime $p$ does not divide $a_1a_2a_3$, then $q$ is isotropic over $\mathbb{Q}_p$.
   - (ii) The form $q$ is everywhere locally isotropic if and only if $q$ is isotropic over $\mathbb{R}$ and $\mathbb{Q}_2$, and over $\mathbb{Q}_p$ for every odd prime $p$ dividing $a_1a_2a_3$. There are only finitely many such primes.
:::

## 직관

유리수를 계수로 갖는 이차형식 하나는 체마다 다르게 보입니다. $x^2 - 2y^2$은 실수에서 $(\sqrt{2}, 1)$을 넣으면 $0$이 되지만 유리수에서는 그런 벡터가 없습니다. 유리수해가 있으면 그 해를 실수로도, $p$진수로도 읽을 수 있으므로 모든 곳에서 해가 있습니다. 이것이 (1)입니다. 쉬운 방향이고, 유리수해가 없다는 증명에 쓰입니다. 한 곳에서 비등방이면 $\mathbb{Q}$에서도 비등방입니다.

어려운 물음은 거꾸로입니다. 모든 곳에 해가 있어도 그 해들은 서로 상관없는 실수와 $p$진수입니다. 거기에서 유리수해 하나를 얻을 수 있을까요? (6)은 변수가 셋 이하일 때 그렇다고 말합니다. 두 변수에서는 "모든 곳에서 제곱인 유리수는 유리수의 제곱이다"가, 세 변수에서는 르장드르 정리가 그 일을 합니다. 이 단원의 나머지는 이것을 모든 변수의 개수로 넓힙니다.

모든 곳을 살핀다고 하면 끝이 없어 보입니다. (7)은 변수가 셋 이상이면 유한 번으로 끝난다고 말합니다. 홀수인 소수 $p$가 처음 세 계수를 나누지 않으면 그 세 변수만으로 이미 $\mathbb{Q}_p$에 해가 있기 때문입니다. 처음 세 계수라고 한 것은 적기 편해서이고, 계수의 순서를 바꾸면 어느 세 계수라도 됩니다.

## 증명

:::idea
(1)–(4)는 이차형식을 다른 체로 옮길 때 지켜지는 것을 모은 것이다. (5)는 말을 맞추는 것이고, (6)은 두 변수에서 행렬식으로, 세 변수에서 앞 강의의 국소–대역 원리로 얻는다. (7)은 처음 세 변수에 가역원 계수의 정리를 쓴다.
:::

:::hint
두 변수의 비퇴화인 이차형식이 등방인지는 행렬식 $d$의 어떤 성질로 정해집니까? 그 성질을 $\mathbb{Q}$와 모든 $K$에서 견주어 보세요.
:::

:::hint
(7)에서 나머지 변수에는 $0$을 넣으면 됩니다.
:::

:::proof
"옮기기의 ($n$)", "등방의 ($n$)", "대각화의 ($n$)"은 차례로 [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]], [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호이다. $\varphi : \mathbb{Q} \to K$는 유리수를 $K$의 원소로 읽는 환 준동형이다.

**(1)의 증명.** (i)은 옮기기의 (1)의 마지막 문장이다. (ii) $q(x) = e$이면 옮기기의 (1)에 의해 $q_K(\varphi(x)) = \varphi(e)$이다.

**(2)의 증명.** 옮기기의 (4)에 의해 $r_K$는 $q_K$와 동치이고, 옮기기의 (3)에 의해 $(cq)_K = \varphi(c)\,q_K$이며 $\varphi(c) \ne 0$이다. $K$에서의 주장은 $q_K$에 쓴 등방의 (1)이고, $\mathbb{Q}$에서의 주장은 $q$에 쓴 등방의 (1)이다.

**(3)의 증명.** 대각화의 (2)의 (ii)에 의해 $q$는 유리수 $b_1, \dots, b_n$에 대한 $\mathsf{q}[b_1, \dots, b_n]$과 동치이다. [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (2)와 대각화의 (1)의 (ii)에 의해 $b_1, \dots, b_n$은 모두 $0$이 아니다. $b_k = u_k/v_k$($u_k$, $v_k$는 정수, $v_k > 0$)를 [[rational-numbers-field|유리수체]]의 (2)의 기약분수 꼴이라 하면 $b_k v_k^2 = u_k v_k$는 $0$이 아닌 정수이다. 대각화의 (4)의 (ii)에 의해 $\mathsf{q}[u_1v_1, \dots, u_nv_n]$은 $\mathsf{q}[b_1, \dots, b_n]$과 동치이다.

**(4)의 증명.** 등방의 (4)에 의해 $q$는 $\mathbb{Q}$에서 등방이다. (1)의 (i)을 쓴다.

**(5)의 증명.** 옮기기의 (3)에 의해 $\mathsf{q}[a, b, c]$를 $L$로 옮긴 것은 $L$에서 읽은 $a$, $b$, $c$를 계수로 하는 대각형이고, $(x, y, z) \in L^3$에서의 값은 $ax^2 + by^2 + cz^2$이다($L = \mathbb{Q}$이면 옮기지 않는다). 등방이라는 말과 풀린다는 말은 둘 다 이 값이 $0$이고 $(0, 0, 0)$이 아닌 $(x, y, z) \in L^3$이 있다는 뜻이다.

**(6)의 증명.** (i) $a = q(1)$이라 하면 $q = \mathsf{q}[a]$이고 $q_K = \mathsf{q}[\varphi(a)]$이다. $\varphi$가 단사이므로 $\varphi(a) = 0$인 것은 정확히 $a = 0$일 때이고, 이것은 $q$가 영함수라는 것과 같다. 등방의 (5)의 (ii)를 $q$와 $q_K$에 쓴다.

(ii) $q$가 $\mathbb{Q}$에서 등방이면 (1)의 (i)에 의해 모든 곳에서 국소 등방이다. 거꾸로 $q$가 모든 곳에서 국소 등방이라 하자. $q$가 퇴화하면 (4)에 의해 $\mathbb{Q}$에서 등방이므로 $q$가 비퇴화라 하자.

$n = 2$일 때. 표준기저에 관한 $q$의 대칭행렬의 행렬식을 $d$라 하자. 옮기기의 (2)에 의해 $q_K$도 비퇴화이고 그 대칭행렬의 행렬식은 $\varphi(d)$이다. 등방의 (5)의 (iv)에 의해, 모든 $K$에서 $-d = s^2$인 $s \in K$가 있다. [[local-solvability|국소에서 풀린다는 것]]의 (2)에 의해 $-d = s^2$인 유리수 $s$가 있고, 다시 등방의 (5)의 (iv)에 의해 $q$는 $\mathbb{Q}$에서 등방이다.

$n = 3$일 때. (3)에 의해 $q$는 $0$이 아닌 정수 $a$, $b$, $c$에 대한 $\mathsf{q}[a, b, c]$와 동치이고, (2)에 의해 $\mathsf{q}[a, b, c]$도 모든 곳에서 국소 등방이다. (5)에 의해 방정식 $ax^2 + by^2 + cz^2 = 0$은 모든 곳에서 국소에서 풀리고, [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (1)에 의해 $\mathbb{Q}$에서 풀린다. 다시 (5)와 (2)에 의해 $q$는 $\mathbb{Q}$에서 등방이다.

**(7)의 증명.** (i) $p$는 소수이고 $a_1a_2a_3$을 나누지 않으므로 $a_1$, $a_2$, $a_3$ 어느 것도 나누지 않는다. [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 $a_1x^2 + a_2y^2 + a_3z^2 = 0$은 $\mathbb{Q}_p$에서 풀리고, (5)에 의해 $\mathsf{q}[a_1, a_2, a_3]$은 $\mathbb{Q}_p$에서 등방이다. 등방의 (3)의 (ii)에 의해 $q$도 $\mathbb{Q}_p$에서 등방이다.

(ii) (i)에 의해, 빠진 곳에서는 $q$가 언제나 등방이다. $a_1a_2a_3$은 $0$이 아닌 정수이므로 그것을 나누는 소수는 모두 $|a_1a_2a_3|$ 이하이고, 따라서 유한 개이다.
:::

## 예시와 반례

:::example[체마다 다른 $\mathsf{q}[1, -2]$]
$\mathsf{q}[1, -2]$는 $-ab = 2$가 제곱인 곳에서 등방입니다. $\mathbb{R}$에서는 등방이고, $\mathbb{Q}_7$에서도 $2 \equiv 3^2 \pmod 7$이므로 등방입니다([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)). $\mathbb{Q}_3$에서는 $\left(\frac{2}{3}\right) = -1$이므로([[legendre-symbol|르장드르 기호]]) 비등방입니다. 따라서 $\mathbb{Q}$에서 비등방입니다. [[sqrt2-is-irrational|√2는 무리수이다]]와 같은 결론을 $\mathbb{Q}_3$에서 얻은 것입니다.
:::

:::example[두 곳만 살피면 되는 네 변수]
$\mathsf{q}[1, 1, 1, -5]$에서는 처음 세 계수의 곱이 $1$이므로 (7)에 의해 $\mathbb{R}$와 $\mathbb{Q}_2$만 살피면 됩니다. $\mathbb{Q}_5$를 살피지 않아도 되는 것은 $x^2 + y^2 + z^2 = 0$에 이미 $5$진수해가 있기 때문입니다. $1 + 4 + 0 = 5$에서 $(1, 2, 0, 1)$이 유리수해이므로 두 곳에서도 물론 등방입니다.
:::

:::counterexample[(7)에서 변수가 둘일 때]
$\mathsf{q}[1, 1]$의 두 계수는 $3$으로 나누어떨어지지 않지만 $\mathbb{Q}_3$에서 비등방입니다. $-1$이 법 $3$의 제곱이 아니기 때문입니다. 두 변수에서는 계수를 나누지 않는 소수에서도 막힐 수 있습니다.
:::

:::counterexample[(7)에서 2 를 빼면]
$\mathsf{q}[1, 1, 1]$은 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 등방이고 $2$는 계수를 나누지 않지만, $\mathbb{Q}_2$에서 비등방입니다([[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (3)). (7)의 (ii)에서 $\mathbb{Q}_2$는 계수와 관계없이 살펴야 합니다.
:::

## 확인 질문

:::check[$q(x_1, x_2) = x_1^2 + 2x_1x_2 + x_2^2$은 모든 곳에서 국소 등방입니까?]
그렇습니다. $q(x_1, x_2) = (x_1 + x_2)^2$이므로 $(1, -1)$에서 값이 $0$입니다. $\mathbb{Q}$에서 등방이므로 (1)의 (i)에 의해 모든 곳에서 국소 등방입니다. 이 $q$는 퇴화하는 이차형식입니다.
:::

:::check[$\mathsf{q}[3, 7, -2, 5]$가 모든 곳에서 국소 등방인지 알려면 어느 곳을 살피면 됩니까? 계수의 순서를 바꾸면 곳을 줄일 수 있습니까?]
적힌 순서대로 (7)을 쓰면 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_7$입니다. $\mathsf{q}[3, -2, 5, 7]$로 바꾸면 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_5$입니다. (2)에 의해 두 답은 같은 물음에 대한 답이므로, $\mathbb{Q}_5$와 $\mathbb{Q}_7$에서는 둘 다 등방입니다. 다시 $\mathsf{q}[7, -2, 5, 3]$으로 바꾸면 $\mathbb{Q}_3$에서도 등방임을 알 수 있어, 남는 곳은 $\mathbb{R}$와 $\mathbb{Q}_2$뿐입니다.
:::
