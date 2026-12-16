---
title: 이차 수체의 정수환에서 소수의 분해
title_en: Splitting of Primes in a Quadratic Field
aliases: [소수가 갈라진다, 소수가 분기한다, 소수가 관성이다, 갈라지는 소수, 분기하는 소수, 관성인 소수, 법 p 근, splitting of primes, split prime, ramified prime, inert prime, Dedekind–Kummer theorem for quadratic fields]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 소수 p 가 생성하는 주 아이디얼 ι(p)𝒪_d 는 서로 다른 켤레인 두 소 아이디얼의 곱(갈라진다), 자기 켤레인 소 아이디얼의 제곱(분기한다), 그 자신이 소 아이디얼(관성이다) 가운데 정확히 하나이다. 어느 것인지는 𝒪_d 의 둘째 기저 원소의 최소다항식이 법 p 로 근을 몇 개 갖는지로 정해지고, 근 r 이 있으면 그 소 아이디얼은 p 와 그 원소에서 r 을 뺀 것으로 생성된다. 분기하는 것은 정확히 p 가 판별식을 나눌 때이고, p = 2 는 d 를 8 로 나눈 나머지로 정해진다.
requires: [division-theorem, divisibility, prime-number, euclids-lemma, quadratic-residue, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, maximal-and-prime-ideals, product-of-finitely-many-ideals, squarefree-integer-for-quadratic-fields, conjugation-on-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, discriminant-of-quadratic-field, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, product-with-conjugate-ideal, prime-ideals-of-quadratic-integer-ring, existence-of-prime-ideal-factorization, unique-prime-ideal-factorization]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.2절 Decomposition of Primes: efg = n, 9.2.1소절 Quadratic Extensions, p.102–103; 4.2절 A Method for Factoring Primes that Often Works, Lemma 4.2.1 과 Theorem 4.2.3, p.53–54; 20장 Exercises, 연습문제 36, p.206"
    checked: original
    note: "9.2.1소절은 이차 수체에서 2 = efg 라고 하고 세 경우를 Ramified(pO_K = 𝔭²), Inert(pO_K 가 소 아이디얼), Split(pO_K = 𝔭₁𝔭₂, 𝔭₁ ≠ 𝔭₂)로 이름 붙인다. 이 항목의 '분기한다, 관성이다, 갈라진다'가 이 세 꼴이고, e, f, g 는 쓰지 않는다. 같은 소절은 O_K 의 생성원의 최소다항식 f(x) 가 법 p 로 중근을 갖는 것이 p 가 분기하는 것과 같고 그것이 p 가 f 의 판별식을 나누는 것과 같다고 적은 뒤 괄호 안에 'In fact, the ramified primes are exactly the ones that divide the discriminant.' 라고 덧붙인다. 이차 수체에서 이 항목의 (4)와 (5)가 앞의 말을, (7)이 뒤의 말을 증명한다. 4.2절의 Theorem 4.2.3 은 p 가 [O_K : ℤ[a]] 를 나누지 않으면 a 의 최소다항식을 법 p 로 기약 인수의 곱 ∏ f̄ᵢ^{eᵢ} 로 쓰고 𝔭ᵢ = (p, fᵢ(a)) 로 두어 pO_K = ∏ 𝔭ᵢ^{eᵢ} 라고 진술하며, 출처는 'we will not prove that the powers are eᵢ here' 라고 적는다. 그 앞의 Lemma 4.2.1 은 같은 가정에서 ℤ[a]/pℤ[a] 와 O_K/pO_K 가 동형임을 보인다. 이 항목에서 𝒪_d 는 언제나 ℤ[√d] 이거나 ℤ[(1 + √d)/2] 이므로 그 지표는 1 이고, 일차 인수 X − r 은 법 p 근 r 에, 그때의 fᵢ(a) 는 η_r 에 해당한다. 법 p 근이 없는 경우는 최소다항식 자신이 법 p 로 기약인 경우이다. 연습문제 36 은 수체에서 p | d_K 와 p 가 분기하는 것이 같음을 보이라고 한다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The factoring algorithm 절, Theorem [Factoring algorithm / Dedekind-Kummer theorem] alg-NT/dedekind.tex:499–515, :519–528; 같은 장 끝의 문제 절, 문제 prob:prove_factoring_algorithm :765–817"
    checked: original
    note: "499–515행의 정리는 O_K 의 원소 θ 에 대하여 |O_K/ℤ[θ]| = j 이고 p ∤ j 이면, θ 의 최소다항식 f 를 법 p 로 ∏ f̄ᵢ^{eᵢ} 로 인수분해하고 𝔭ᵢ = (fᵢ(θ), p) 로 두면 𝔭ᵢ 는 소 아이디얼이고 (p) = ∏ 𝔭ᵢ^{eᵢ} 라고 진술한다. 528행은 증명을 문제 prob:prove_factoring_algorithm 으로 남긴다고 적고, 765–817행의 그 문제는 (a) 𝔭ᵢ 가 소 아이디얼이다, (b) (p) 가 ∏ 𝔭ᵢ^{eᵢ} 를 나눈다, (c) 노름으로 같음을 보인다의 세 단계를 풀이로 준다. 이 항목의 (3)이 (a)에 해당하는 것을 표준 기저와 노름으로 보이고, 곱이 ι(p)𝒪_d 라는 것은 아이디얼과 그 켤레 아이디얼의 곱의 (1)로 얻는다. 관성인 경우(법 p 근이 없는 경우)는 이 항목의 (4)의 (iii)에서 ι(p)𝒪_d 를 품는 소 아이디얼의 노름으로 따로 보인다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 분해 정리의 증명 단계와 p = 2 경계를 다시 따지고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$, 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것, 판별식 $\Delta_d$는 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 것이다. 아이디얼과 주 아이디얼은 [[ideal|아이디얼]]의 것, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이며, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이고 $I^2 = II$로 쓴다. 아이디얼의 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것, 아이디얼 $(\alpha, \beta)$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다. "$P$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것이고, 소 아이디얼 분해는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고 $p$는 [[prime-number|소수]]이다. 정수 $t_d$를 $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $0$으로, $d \equiv 1 \pmod 4$이면 $1$로 둔다. 정수 $r$마다 $[\eta_r]_{\mathcal{E}_d} = (-r, 1)$인 $\eta_r \in \mathcal{O}_d$를 둔다. 곧 $d \equiv 2, 3 \pmod 4$이면 $\eta_r = \sqrt{d} - r$이고, $d \equiv 1 \pmod 4$이면 $\eta_r = \frac{1 + \sqrt{d}}{2} - r$이다.

**법 $p$ 근.** $p \mid \operatorname{Nm}_d(\eta_r)$인 정수 $r$을 **법 $p$ 근**(root modulo $p$)이라 한다.

**정의.** 소수 $p$에 대하여 다음과 같이 말한다.

- $\sigma_d(P) \ne P$인 $\{0\}$이 아닌 소 아이디얼 $P$가 있어 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$이면 **$p$가 $\mathcal{O}_d$에서 갈라진다**(splits)고 한다.
- $\{0\}$이 아닌 소 아이디얼 $P$가 있어 $\iota(p)\mathcal{O}_d = P^2$이면 **$p$가 $\mathcal{O}_d$에서 분기한다**(ramifies)고 한다.
- $\iota(p)\mathcal{O}_d$가 소 아이디얼이면 **$p$가 $\mathcal{O}_d$에서 관성이다**(is inert)라고 한다.

다음이 성립한다.

1. (근의 식) 모든 정수 $r$에서, $d \equiv 2, 3 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - d$이고, $d \equiv 1 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - r - k$이다. 또
   $$
   \begin{aligned}
   \sigma_d(\eta_r) &= -\eta_{t_d - r}, \\
   4\operatorname{Nm}_d(\eta_r) &= (2r - t_d)^2 - \Delta_d
   \end{aligned}
   $$
   이고, 모든 정수 $r'$에서
   $$
   \begin{aligned}
   &\operatorname{Nm}_d(\eta_r) - \operatorname{Nm}_d(\eta_{r'}) \\
   &\quad = (r - r')(r + r' - t_d)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Nm}_d(\eta_{t_d - r}) = \operatorname{Nm}_d(\eta_r)$이다.
2. (근은 많아야 두 류) $r$이 법 $p$ 근이면 $t_d - r$도 법 $p$ 근이고, 정수 $r'$이 법 $p$ 근인 것은 정확히 $r' \equiv r$이거나 $r' \equiv t_d - r \pmod p$일 때이다.
3. (근에서 나오는 소 아이디얼) $r$이 법 $p$ 근이고 $b$가 $-r$을 $p$로 나눈 [[division-theorem|나눗셈 정리]]의 나머지라 하자. 아이디얼 $(p, \eta_r)$의 표준 기저는 $(p, b, 1)$이고, $[\mathcal{O}_d : (p, \eta_r)] = p$이며, 아이디얼 $(p, \eta_r)$는 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 $p$이다. 또 다음이 성립한다.
   - (i) 법 $p$ 근 $r'$에 대하여 아이디얼 $(p, \eta_r)$와 아이디얼 $(p, \eta_{r'})$가 같은 것은 정확히 $r \equiv r' \pmod p$일 때이다.
   - (ii) $\sigma_d$로 아이디얼 $(p, \eta_r)$를 옮긴 켤레 아이디얼은 아이디얼 $(p, \eta_{t_d - r})$이다.
   - (iii) $\iota(p)\mathcal{O}_d$는 아이디얼 $(p, \eta_r)$와 그 켤레 아이디얼의 곱이다.
4. (근으로 가르기)
   - (i) 법 $p$ 근 $r$이 있고 $r \not\equiv t_d - r \pmod p$이면 $p$는 갈라진다. $P$를 아이디얼 $(p, \eta_r)$라 하면 $\sigma_d(P)$는 아이디얼 $(p, \eta_{t_d - r})$이고, $\sigma_d(P) \ne P$이며 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$이다.
   - (ii) 법 $p$ 근 $r$이 있고 $r \equiv t_d - r \pmod p$이면 $p$는 분기한다. $P$를 아이디얼 $(p, \eta_r)$라 하면 $\sigma_d(P) = P$이고 $\iota(p)\mathcal{O}_d = P^2$이다.
   - (iii) 법 $p$ 근이 없으면 $p$는 관성이고 $[\mathcal{O}_d : \iota(p)\mathcal{O}_d] = p^2$이다.
5. (정확히 하나) 모든 소수 $p$는 갈라진다, 분기한다, 관성이다 가운데 정확히 하나에 든다. $p$가 갈라지는 것은 정확히 (4)의 (i)의 조건이, 분기하는 것은 정확히 (4)의 (ii)의 조건이, 관성인 것은 정확히 법 $p$ 근이 없을 때이다. 또 $\iota(p)\mathcal{O}_d$의 소 아이디얼 분해는 다음 셋 가운데 정확히 하나의 꼴이다.
   - (i) (갈라질 때) 길이 $2$인 열 $P, \sigma_d(P)$와 그 순서를 바꾼 열뿐이고, $P \ne \sigma_d(P)$이다. 법 $p$ 근 $r$마다 $P$는 아이디얼 $(p, \eta_r)$이거나 아이디얼 $(p, \eta_{t_d - r})$이다.
   - (ii) (분기할 때) 길이 $2$인 열 $P, P$뿐이고, $\sigma_d(P) = P$이다. 법 $p$ 근 $r$마다 $P$는 아이디얼 $(p, \eta_r)$이다.
   - (iii) (관성일 때) 길이 $1$인 열 $\iota(p)\mathcal{O}_d$뿐이다.
6. ($p = 2$) $d \equiv 1 \pmod 8$이면 $2$는 갈라지고 $0$과 $1$이 법 $2$ 근이며, $\iota(2)\mathcal{O}_d$는 아이디얼 $(2, \eta_0)$와 아이디얼 $(2, \eta_1)$의 곱이다. $d \equiv 5 \pmod 8$이면 $2$는 관성이다. $d \equiv 2 \pmod 4$이면 $2$는 분기하고 $\iota(2)\mathcal{O}_d$는 아이디얼 $(2, \sqrt{d})$의 제곱이며, $d \equiv 3 \pmod 4$이면 $2$는 분기하고 $\iota(2)\mathcal{O}_d$는 아이디얼 $(2, \sqrt{d} - 1)$의 제곱이다.
7. (판별식) $p$가 분기하는 것은 정확히 $p \mid \Delta_d$일 때이다. $p$가 홀수이면 $p \mid \Delta_d$인 것은 정확히 $p \mid d$일 때이다.
:::

:::english
Let $d \ne 1$ be squarefree and $p$ a prime. Put $t_d = 0$ if $d \equiv 2, 3 \pmod 4$ and $t_d = 1$ if $d \equiv 1 \pmod 4$, and for an integer $r$ let $\eta_r \in \mathcal{O}_d$ have coordinates $(-r, 1)$ in $\mathcal{E}_d$. An integer $r$ is a **root modulo $p$** if $p \mid \operatorname{Nm}_d(\eta_r)$. The prime $p$ **splits** if $\iota(p)\mathcal{O}_d = P\sigma_d(P)$ for a nonzero prime ideal $P \ne \sigma_d(P)$, **ramifies** if $\iota(p)\mathcal{O}_d = P^2$ for a nonzero prime ideal $P$, and **is inert** if $\iota(p)\mathcal{O}_d$ is prime.

1. $\operatorname{Nm}_d(\eta_r) = r^2 - d$ or $r^2 - r - k$; $\sigma_d(\eta_r) = -\eta_{t_d - r}$; $4\operatorname{Nm}_d(\eta_r) = (2r - t_d)^2 - \Delta_d$; and $\operatorname{Nm}_d(\eta_r) - \operatorname{Nm}_d(\eta_{r'}) = (r - r')(r + r' - t_d)$.
2. If $r$ is a root modulo $p$, the roots modulo $p$ are exactly the integers congruent to $r$ or to $t_d - r$.
3. For a root $r$, the ideal $(p, \eta_r)$ has standard basis $(p, b, 1)$ with $b$ the remainder of $-r$ modulo $p$; it is a nonzero prime ideal of norm $p$ lying over $p$. Two such ideals coincide exactly when the roots are congruent; the conjugate of $(p, \eta_r)$ is $(p, \eta_{t_d - r})$; and $\iota(p)\mathcal{O}_d$ is the product of $(p, \eta_r)$ and its conjugate.
4. If there is a root $r \not\equiv t_d - r$, then $p$ splits with $P = (p, \eta_r)$; if there is a root $r \equiv t_d - r$, then $p$ ramifies with $P = (p, \eta_r) = \sigma_d(P)$; if there is no root, $p$ is inert and $[\mathcal{O}_d : \iota(p)\mathcal{O}_d] = p^2$.
5. Every prime is in exactly one of the three cases, characterized as in (4), and the prime ideal factorization of $\iota(p)\mathcal{O}_d$ is, respectively, $P, \sigma_d(P)$ with $P \ne \sigma_d(P)$; $P, P$ with $\sigma_d(P) = P$; or $\iota(p)\mathcal{O}_d$ alone.
6. ($p = 2$) $2$ splits if $d \equiv 1 \pmod 8$, is inert if $d \equiv 5 \pmod 8$, and ramifies if $d \equiv 2, 3 \pmod 4$.
7. $p$ ramifies exactly when $p \mid \Delta_d$; for odd $p$ this means $p \mid d$.
:::

## 직관

$\mathcal{O}_d$의 둘째 기저 원소 $\sqrt{d}$나 $\frac{1 + \sqrt{d}}{2}$는 정수 계수의 이차식 $X^2 - d$나 $X^2 - X - k$의 근이고, (1)에 의해 $\operatorname{Nm}_d(\eta_r)$는 그 이차식에 $r$을 넣은 값입니다. 그래서 법 $p$ 근은 이 이차식을 법 $p$로 풀었을 때의 해입니다. 이차식을 법 $p$로 보면 서로 다른 두 일차식으로 쪼개지거나, 같은 일차식의 제곱이 되거나, 쪼개지지 않습니다. 이 세 경우가 그대로 $\iota(p)\mathcal{O}_d$가 쪼개지는 세 꼴이 됩니다. 일차식 $X - r$ 하나에는 아이디얼 $(p, \eta_r)$ 하나가 대응합니다.

근 $r$이 있으면 그 짝 $t_d - r$도 근이고, 두 근이 법 $p$로 같은지 다른지가 분기와 갈라짐을 가릅니다. 두 근이 같다는 것은 $p \mid 2r - t_d$라는 것이고, (1)의 둘째 식 $4\operatorname{Nm}_d(\eta_r) = (2r - t_d)^2 - \Delta_d$에서 이것이 $p \mid \Delta_d$와 이어집니다. 이차방정식이 중근을 갖는 것이 판별식이 $0$인 것과 같다는 사실의 법 $p$ 판입니다. 다만 $p = 2$에서는 $4$가 $0$과 합동이라 이 식으로 가를 수 없어서 (6)에서 따로 셉니다.

## 증명

:::idea
(3)은 아이디얼의 ℤ-기저의 판정으로 아이디얼 $(p, \eta_r)$의 표준 기저를 구하고, 노름이 $p$라는 것에서 소 아이디얼임을 얻는다. 켤레 아이디얼은 표준 기저의 공식으로, $\iota(p)\mathcal{O}_d$와의 관계는 켤레 아이디얼과의 곱의 공식으로 얻는다. 근이 없을 때는 $\iota(p)\mathcal{O}_d$를 품는 소 아이디얼의 노름이 $p$일 수 없음을 보인다. 세 경우가 겹치지 않는 것은 소 아이디얼 분해의 유일성이다.
:::

:::hint
$\operatorname{Nm}_d(\eta_r)$에 [[quadratic-integer-ring-as-lattice|정수 기저]]의 (3)의 노름 식을 좌표 $(-r, 1)$로 써 보세요. 근이 없을 때, 노름이 $p$인 소 아이디얼의 표준 기저 $(p, b, 1)$의 둘째 원소의 노름은 $p$의 배수입니다.
:::

:::proof
**쓰는 사실.** "정수 기저의 (n)"은 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (n), "격자의 (n)"은 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (n), "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n), "켤레 아이디얼의 (n)"은 [[conjugate-ideal|켤레 아이디얼]]의 (n), "소 아이디얼의 (n)"은 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (n), "존재의 (n)"과 "유일성의 (n)"은 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]와 [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]의 (n)이다. 아이디얼 $(\alpha, \beta)$는 $\alpha$와 $\beta$를 품는 가장 작은 아이디얼이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)). 길이 $1$, $2$인 아이디얼의 열의 곱이 차례로 그 항, 두 항의 곱 $IJ$라는 것은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (1)이다. "유클리드의 보조정리"는 [[euclids-lemma|유클리드의 보조정리]]의 (1)이다.

**1의 증명.** 정수 기저의 (3)을 좌표 $(m, n) = (-r, 1)$에 쓴다. $d \equiv 2, 3 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - d$이고 $[\sigma_d(\eta_r)]_{\mathcal{E}_d} = (-r, -1)$이다. $\eta_{-r}$의 좌표는 $(r, 1)$이므로 정수 기저의 (2)에 의해 $\sigma_d(\eta_r) = -\eta_{-r} = -\eta_{t_d - r}$이다. $d \equiv 1 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - r - k$이고 $[\sigma_d(\eta_r)]_{\mathcal{E}_d} = (-r + 1, -1)$이다. $\eta_{1 - r}$의 좌표는 $(r - 1, 1)$이므로 $\sigma_d(\eta_r) = -\eta_{1 - r} = -\eta_{t_d - r}$이다.

둘째 식: $d \equiv 2, 3$이면 $4(r^2 - d) = (2r)^2 - 4d$이고 $\Delta_d = 4d$, $t_d = 0$이다. $d \equiv 1$이면 $d = 4k + 1$이므로 $4(r^2 - r - k) = 4r^2 - 4r + 1 - d = (2r - 1)^2 - d$이고 $\Delta_d = d$, $t_d = 1$이다.

셋째 식: $d \equiv 2, 3$이면 $(r^2 - d) - (r'^2 - d) = (r - r')(r + r')$이다. $d \equiv 1$이면 $(r^2 - r - k) - (r'^2 - r' - k) = (r - r')(r + r') - (r - r') = (r - r')(r + r' - 1)$이다. $r' = t_d - r$이면 $r + r' - t_d = 0$이므로 두 노름이 같다.

**2의 증명.** $r$이 법 $p$ 근이라 하자. (1)에 의해 $\operatorname{Nm}_d(\eta_{t_d - r}) = \operatorname{Nm}_d(\eta_r)$이므로 $t_d - r$도 법 $p$ 근이다. $r'$이 법 $p$ 근이면 $p$가 (1)의 셋째 식의 왼쪽을 나누므로 $p \mid (r - r')(r + r' - t_d)$이고, 유클리드의 보조정리에 의해 $p \mid r - r'$이거나 $p \mid r + r' - t_d$, 곧 $r' \equiv r$이거나 $r' \equiv t_d - r \pmod p$이다. 거꾸로 $s$가 법 $p$ 근이고 $r' \equiv s \pmod p$이면 (1)의 셋째 식의 오른쪽이 $r' - s$의 배수이므로 $\operatorname{Nm}_d(\eta_{r'}) \equiv \operatorname{Nm}_d(\eta_s) \equiv 0 \pmod p$이다. $s$에 $r$과 $t_d - r$을 넣으면 된다.

**3의 증명.** $I$를 아이디얼 $(p, \eta_r)$라 하고 $[\beta]_{\mathcal{E}_d} = (b, 1)$인 $\beta \in \mathcal{O}_d$를 두자. $\beta$의 좌표는 $\eta_{-b}$의 좌표이므로 $\beta = \eta_{-b}$이고, $-b \equiv r \pmod p$이므로 (2)에 의해 $p \mid \operatorname{Nm}_d(\beta)$이다. $0 \le b < p$이므로 정수의 세 쌍 $(p, b, 1)$은 격자의 (4)의 세 조건 $1 \mid p$, $1 \mid b$, $p \cdot 1 \mid \operatorname{Nm}_d(\beta)$를 만족하고, $J = \operatorname{span}_{\mathbb{Z}}(\iota(p), \beta)$는 표준 기저가 $(p, b, 1)$인 아이디얼이다.

$b + r = pq$인 정수 $q$가 있다. 좌표를 비교하면 정수 기저의 (2)에 의해 $\eta_r = \beta - \iota(b + r) = \beta - \iota(q)\iota(p)$이다. 따라서 $\eta_r \in J$이고 $\iota(p) \in J$이므로 $I \subseteq J$이다. 거꾸로 $\beta = \eta_r + \iota(q)\iota(p) \in I$이고 $\iota(p) \in I$이며 $I$는 $\mathbb{Z}$-부분가군이므로(격자의 (1)) $J \subseteq I$이다. 따라서 $I = J$이고 $I$의 표준 기저는 $(p, b, 1)$이다. 노름의 (2)에 의해 $[\mathcal{O}_d : I] = p \cdot 1 = p$이고, 소 아이디얼의 (6)에 의해 $I$는 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 $p$이다.

(i) $r'$이 법 $p$ 근이고 $b'$이 $-r'$을 $p$로 나눈 나머지이면, 위에서 아이디얼 $(p, \eta_{r'})$의 표준 기저는 $(p, b', 1)$이다. 격자의 (3)과 (4)에 의해 두 아이디얼이 같은 것은 정확히 표준 기저가 같을 때, 곧 $b = b'$일 때이고, 나눗셈 정리에 의해 이것은 정확히 $-r \equiv -r' \pmod p$, 곧 $r \equiv r' \pmod p$일 때이다.

(ii) 켤레 아이디얼의 (4)에 의해 $\sigma_d(I)$의 표준 기저는 $(p, b^*, 1)$이고, $b^*$는 $d \equiv 2, 3$이면 $-b$를, $d \equiv 1$이면 $-b - 1$을 $p$로 나눈 나머지이다. $-b \equiv r$이므로 어느 경우에나 $b^* \equiv r - t_d \pmod p$이다. 한편 (2)에 의해 $t_d - r$은 법 $p$ 근이고, 위에서 아이디얼 $(p, \eta_{t_d - r})$의 표준 기저는 $(p, b'', 1)$이며 $b''$은 $-(t_d - r) = r - t_d$를 $p$로 나눈 나머지이다. 나눗셈 정리에 의해 $b^* = b''$이므로, 격자의 (4)에 의해 $\sigma_d(I)$는 아이디얼 $(p, \eta_{t_d - r})$이다.

(iii) $[\mathcal{O}_d : I] = p$이므로 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]의 (1)에 의해 $I\,\sigma_d(I) = \iota(p)\mathcal{O}_d$이다.

**4의 증명.** (i) $P$를 아이디얼 $(p, \eta_r)$라 하자. (3)에 의해 $P$는 $\{0\}$이 아닌 소 아이디얼이고, (3)의 (ii)에 의해 $\sigma_d(P)$는 아이디얼 $(p, \eta_{t_d - r})$이며, (2)에 의해 $t_d - r$은 법 $p$ 근이다. $r \not\equiv t_d - r$이므로 (3)의 (i)에 의해 $\sigma_d(P) \ne P$이다. (3)의 (iii)에 의해 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$이다. 따라서 $p$는 갈라진다.

(ii) 같은 $P$에 대하여 $r \equiv t_d - r$이므로 (3)의 (i)과 (ii)에 의해 $\sigma_d(P) = P$이고, (3)의 (iii)에 의해 $\iota(p)\mathcal{O}_d = P\,P = P^2$이다. 따라서 $p$는 분기한다.

(iii) 법 $p$ 근이 없다고 하자. 격자의 (6)의 (ii)에 의해 $\iota(p)\mathcal{O}_d$의 표준 기저는 $(p, 0, p)$이고 $p \ne 1$이므로 격자의 (6)의 (i)에 의해 $\iota(p)\mathcal{O}_d \ne \mathcal{O}_d$이며, $\iota(p)\mathcal{O}_d \ne \{0\}$이다. 존재의 (1)에 의해 $\iota(p)\mathcal{O}_d$는 소 아이디얼 분해 $P_1, \dots, P_s$를 갖고, 존재의 (2)의 (iii)에 의해 $s \ge 1$이며, 존재의 (2)의 (ii)에 의해 $\iota(p)\mathcal{O}_d \subseteq P_1$이다. $\iota(p) \in P_1$이므로 소 아이디얼의 (1)에 의해 $P_1$ 아래의 소수는 $p$이고, 소 아이디얼의 (3)에 의해 $[\mathcal{O}_d : P_1]$은 $p$이거나 $p^2$이다.

$[\mathcal{O}_d : P_1] = p$라 하자. 소 아이디얼의 (1)과 (3)의 (i)에 의해 $P_1$의 표준 기저는 어떤 정수 $b$에 대하여 $(p, b, 1)$이고, $[\beta]_{\mathcal{E}_d} = (b, 1)$인 $\beta$는 $P_1$에 든다. 격자의 (2)의 (iii)에 의해 $p \mid \operatorname{Nm}_d(\beta)$이고 $\beta = \eta_{-b}$이므로 $-b$는 법 $p$ 근이다. 이것은 가정과 어긋난다. 따라서 $[\mathcal{O}_d : P_1] = p^2$이고, 소 아이디얼의 (3)의 (ii)에 의해 $P_1 = \iota(p)\mathcal{O}_d$이다. 곧 $\iota(p)\mathcal{O}_d$는 소 아이디얼이고 $p$는 관성이다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (3)에 의해 $[\mathcal{O}_d : \iota(p)\mathcal{O}_d] = p^2$이다.

**5의 증명.** 법 $p$ 근이 있으면 그중 하나 $r$에서 $r \equiv t_d - r$이거나 아니므로, (4)에 의해 $p$는 세 경우 가운데 적어도 하나에 든다.

먼저 $p$가 분기하여 $\iota(p)\mathcal{O}_d = Q^2$이면 $\sigma_d(Q) = Q$임을 보인다. 켤레 아이디얼의 (3)의 (iii)과 (2)에 의해 $\sigma_d(Q)\,\sigma_d(Q) = \sigma_d(Q^2) = \sigma_d(\iota(p)\mathcal{O}_d) = \iota(p)\mathcal{O}_d$이고, 켤레 아이디얼의 (1)과 (5)에 의해 $\sigma_d(Q)$는 $\{0\}$이 아닌 소 아이디얼이다. 그러므로 $Q, Q$와 $\sigma_d(Q), \sigma_d(Q)$는 둘 다 $\iota(p)\mathcal{O}_d$의 소 아이디얼 분해이고, 유일성의 (1)에 의해 $\sigma_d(Q)$는 첫째 분해의 어떤 항, 곧 $Q$와 같다.

갈라지는 경우의 $P, \sigma_d(P)$(켤레 아이디얼의 (1), (5)에 의해 $\sigma_d(P)$도 $\{0\}$이 아닌 소 아이디얼이다), 분기하는 경우의 $Q, Q$, 관성인 경우의 $\iota(p)\mathcal{O}_d$는 각각 길이 $2$, $2$, $1$인 $\iota(p)\mathcal{O}_d$의 소 아이디얼 분해이다. 유일성의 (1)에 의해 두 분해의 길이는 같으므로, 관성인 것과 다른 두 경우는 함께 성립하지 않는다. 갈라지기도 하고 분기하기도 하면 유일성의 (1)의 전단사 $\pi$에 의해 $P$와 $\sigma_d(P)$는 둘 다 분해 $Q, Q$의 항, 곧 $Q$와 같으므로 $P = \sigma_d(P)$가 되어 $P \ne \sigma_d(P)$와 어긋난다. 따라서 정확히 하나에 든다.

이제 (4)의 세 조건은 서로 겹치지 않고 모든 경우를 덮는다(법 $p$ 근이 있으면 (2)에 의해 $r \equiv t_d - r$인지는 근 $r$을 바꾸어도 같다: $r' \equiv t_d - r$이면 $t_d - r' \equiv r$이다). 각 조건에서 (4)가 정하는 경우가 성립하고 세 경우는 함께 성립하지 않으므로, 예를 들어 $p$가 갈라지면 (4)의 (ii)나 (iii)의 조건은 성립할 수 없고 따라서 (i)의 조건이 성립한다. 나머지 둘도 같다.

분해의 꼴: 갈라지면 $P, \sigma_d(P)$가 분해이므로 유일성의 (1)에 의해 모든 분해는 길이 $2$이고 그 항은 $P$와 $\sigma_d(P)$를 하나씩 갖는다. 또 (4)의 (i)과 (3)의 (ii)에 의해 법 $p$ 근 $r$마다 아이디얼 $(p, \eta_r)$와 아이디얼 $(p, \eta_{t_d - r})$도 분해이므로, 유일성의 (1)에 의해 $P$는 그 둘 가운데 하나이다. 분기하면 앞 단락에 의해 $\sigma_d(P) = P$이고, 모든 분해는 $P, P$이며, (4)의 (ii)의 분해와 비교하면 $P$는 아이디얼 $(p, \eta_r)$이다. 관성이면 모든 분해는 $\iota(p)\mathcal{O}_d$ 하나로 된 열이다.

**6의 증명.** $d \equiv 1 \pmod 4$이면 $t_d = 1$, $d = 4k + 1$이고 $\operatorname{Nm}_d(\eta_r) = r(r - 1) - k$이다. $r$과 $r - 1$ 가운데 하나는 짝수이므로 $r(r - 1)$은 짝수이고, $\operatorname{Nm}_d(\eta_r)$가 짝수인 것은 정확히 $k$가 짝수일 때이다. $d \equiv 1 \pmod 8$인 것은 $8 \mid 4k$, 곧 $k$가 짝수일 때이다. 그때 $0$과 $1$은 법 $2$ 근이고 $0 \not\equiv 1 - 0 \pmod 2$이므로 (4)의 (i)에 의해 $2$는 갈라지고, (3)의 (ii)와 (iii)에 의해 $\iota(2)\mathcal{O}_d$는 아이디얼 $(2, \eta_0)$와 아이디얼 $(2, \eta_1)$의 곱이다. $d \equiv 5 \pmod 8$이면 $k$가 홀수이고 법 $2$ 근이 없으므로 (4)의 (iii)에 의해 $2$는 관성이다.

$d \equiv 2 \pmod 4$이면 $t_d = 0$이고 $\operatorname{Nm}_d(\eta_0) = -d$는 짝수이므로 $0$은 법 $2$ 근이며 $0 \equiv -0$이다. (4)의 (ii)에 의해 $2$는 분기하고 $P$는 아이디얼 $(2, \eta_0)$, 곧 아이디얼 $(2, \sqrt{d})$이다. $d \equiv 3 \pmod 4$이면 $\operatorname{Nm}_d(\eta_1) = 1 - d$는 짝수이므로 $1$은 법 $2$ 근이고 $1 \equiv -1 \pmod 2$이다. (4)의 (ii)에 의해 $2$는 분기하고 $P$는 아이디얼 $(2, \eta_1)$, 곧 아이디얼 $(2, \sqrt{d} - 1)$이다. [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (3)에 의해 $d$는 이 네 경우 가운데 하나에 든다.

**7의 증명.** $p$가 분기한다고 하자. (5)에 의해 법 $p$ 근 $r$이 있고 $r \equiv t_d - r$, 곧 $p \mid 2r - t_d$이다. (1)의 둘째 식에 의해 $\Delta_d = (2r - t_d)^2 - 4\operatorname{Nm}_d(\eta_r)$이고 오른쪽의 두 항이 $p$의 배수이므로 $p \mid \Delta_d$이다.

거꾸로 $p \mid \Delta_d$라 하자. $p = 2$이면, $d \equiv 1 \pmod 4$일 때 $\Delta_d = d$는 홀수이므로 $d \equiv 2, 3 \pmod 4$이고, (6)에 의해 $2$는 분기한다. $p$가 홀수이면 [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 있다. $t_d = 0$이면 $r = 0$, $t_d = 1$이면 $r = m + 1$로 두면 $2r - t_d$는 $0$이거나 $p$이므로 $p \mid 2r - t_d$이다. (1)의 둘째 식에 의해 $p \mid 4\operatorname{Nm}_d(\eta_r)$이고, $p$는 홀수라 $p \nmid 4$이므로 유클리드의 보조정리에 의해 $p \mid \operatorname{Nm}_d(\eta_r)$이다. 곧 $r$은 법 $p$ 근이고 $r \equiv t_d - r$이므로 (4)의 (ii)에 의해 $p$는 분기한다.

$p$가 홀수이면 $\Delta_d$는 $d$이거나 $4d$이고 $p \nmid 4$이므로, 유클리드의 보조정리에 의해 $p \mid \Delta_d$인 것은 정확히 $p \mid d$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −2 에서 3 위의 두 소 아이디얼]
$d = -2$이면 $t_{-2} = 0$이고 $\operatorname{Nm}_{-2}(\eta_r) = r^2 + 2$입니다. $r = 1$에서 $3$이므로 $1$은 법 $3$ 근이고, 짝 근은 $-1 \equiv 2 \pmod 3$이라 $1$과 합동이 아닙니다. (4)의 (i)에 의해 $3$은 갈라집니다. $P$를 아이디얼 $(3, \sqrt{-2} - 1)$라 하면 (3)에 의해 표준 기저는 $(3, 2, 1)$이고, $\sigma_{-2}(P)$는 아이디얼 $(3, \sqrt{-2} + 1)$이며 그 표준 기저는 $(3, 1, 1)$입니다. 생성원 $\eta_1 = \sqrt{-2} - 1$은 $P$에 들고 $\operatorname{Nm}_{-2}(\eta_1) = 3$이므로, [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 주 아이디얼 $\eta_1\mathcal{O}_{-2}$의 노름은 $3$입니다. $\eta_1\mathcal{O}_{-2} \subseteq P$이고 두 노름이 같으므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $P = \eta_1\mathcal{O}_{-2}$입니다. 같은 까닭으로 $\sigma_{-2}(P) = (\sqrt{-2} + 1)\mathcal{O}_{-2}$이고, $\iota(3) = -(\sqrt{-2} - 1)(\sqrt{-2} + 1)$입니다.
:::

:::counterexample[d = 5 에서 X² − 5 를 법 2 로 풀기]
$d = 5$에서 $\mathbb{Z}[\sqrt{5}]$만 보고 $X^2 - 5$를 법 $2$로 풀면, $1^2 - 5 = -4$이므로 $1$이 유일한 해이고 $X^2 - 5 \equiv (X - 1)^2 \pmod 2$라서 $2$가 분기하는 것처럼 보입니다. 그러나 $5 \equiv 1 \pmod 4$이므로 이 항목의 법 $p$ 근은 $\frac{1 + \sqrt{5}}{2}$의 이차식 $r^2 - r - 1$로 정하고, $r(r - 1) - 1$은 늘 홀수이므로 법 $2$ 근이 없습니다. $5 \equiv 5 \pmod 8$이므로 (6)에 의해 $2$는 관성이고, $\Delta_5 = 5$는 홀수이므로 (7)에 의해서도 $2$는 분기하지 않습니다. $\eta_r$를 $\mathcal{E}_d$의 둘째 항으로 정한 것은 이 때문입니다.
:::

## 확인 질문

:::check[$d = 3$에서 $3$은 어떻게 쪼개지는가?]
$t_3 = 0$이고 $\operatorname{Nm}_3(\eta_0) = -3$이므로 $0$은 법 $3$ 근이고 $0 \equiv -0$입니다. (4)의 (ii)에 의해 $3$은 분기하고 $\iota(3)\mathcal{O}_3$는 아이디얼 $(3, \sqrt{3})$의 제곱입니다. $\operatorname{Nm}_3(\sqrt{3}) = -3$이므로 이 아이디얼은 주 아이디얼 $\sqrt{3}\,\mathcal{O}_3$와 같습니다(노름이 $3$으로 같고 하나가 다른 하나에 듭니다). $\Delta_3 = 12$이고 $3 \mid 12$이므로 (7)과도 맞습니다.
:::

:::check[(4)의 (iii)의 증명에서 법 $p$ 근이 없다는 가정은 어디에 쓰였는가?]
$\iota(p)\mathcal{O}_d$를 품는 소 아이디얼 $P_1$의 노름이 $p$라면 그 표준 기저 $(p, b, 1)$에서 $-b$가 법 $p$ 근이 된다는 곳입니다. 근이 있으면 실제로 노름이 $p$인 소 아이디얼 $(p, \eta_r)$가 $\iota(p)\mathcal{O}_d$를 품습니다.
:::
