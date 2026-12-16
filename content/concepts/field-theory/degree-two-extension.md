---
title: 차수가 2인 확대
title_en: Extensions of Degree Two
aliases: [이차 확대, 차수 2인 확대, 완전제곱 꼴, 제곱이 밑체에 드는 원소, 근의 공식과 체, quadratic extension, extension of degree two, completing the square]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "K ⊆ L 이 ℂ 의 부분체이고 [L : K] = 2 이면 L = K(β) 이고 β² ∈ K, β ∉ K 인 β ∈ L 이 있다. 거꾸로 β² ∈ K 이면 [K(β) : K] 는 1 또는 2 이고, β ∉ K 이면 최소다항식은 X² − β² 이다. 차수가 2 인 확대는 X² − β² 의 분해체이고, K 위의 이차방정식의 근 z 는 δ = 2az + b 로 K(z) = K(δ), δ² = b² − 4ac 이다."
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, ring, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, irreducible-polynomial, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, tower-law, splitting-field, complex-number, complex-field, splitting-fields-in-complex-numbers, square-root-exists, rational-and-irrational-numbers, roots-of-unity]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Lemma 5.3.6 의 증명 첫 문단 (p.79), Proposition 5.3.9 의 증명 끝 문단 (p.81); 4.2절, Examples 4.2.11 (i) (p.57); 6.2절, Examples 6.2.8 (iii) (p.88); 7.1절, Examples 7.1.3 (iii) (p.99), Example 7.1.16 (p.105)"
    checked: original
    note: "(1)의 앞부분(L − K 의 원소 하나를 잡으면 차수의 곱셈 공식에 의해 그 원소를 붙인 체가 L 이다)은 출처 Lemma 5.3.6 의 증명 첫 문단(p.79, 'Choose some β ∈ L \\ K. By applying the tower law to L : K(β) : K and using the hypothesis that [L : K] = 2, we see that K(β) = L')과 같은 논법이다. 원소 하나가 있다는 것만 쓰므로 선택이 아니다. 출처는 그 원소를 제곱이 K 에 들도록 고치지 않는다. 출처 Proposition 5.3.9 의 증명 끝 문단(p.81)은 'If deg_L(x) = 2, i.e. [L(x) : L] = 2, then L(x) is an iterated quadratic extension of Q' 라고 쓴다. 출처의 iterated quadratic 과 Proposition 5.3.9 는 ℝ 의 부분체에서 진술하고(Lemma 5.3.6 은 아무 확대 M : K 에서 진술한다), 이 항목은 ℂ 의 부분체에서 진술한다. 예시 '$\\mathbb{Q}$에 $\\omega_3$을 붙인 체' 의 체는 출처 Example 7.1.16(p.105)이 ω = e^{2πi/3} 에 대하여 'Q(ω) is the splitting field of t² + t + 1 over Q' 라고 적는 체와 같고, 출처 Examples 6.2.8 (iii)(p.88)도 'deg_Q(ω) = 2 as ω has minimal polynomial 1 + t + t²' 라고 적는다. (3)과 가까운 진술로, 출처 Examples 7.1.3 (iii)(p.99)는 'Every extension of degree 2 is normal' 이라 적고 그 증명은 Workshop 4 의 문제로 돌린다. 반례 '$K$ 밖의 원소를 아무것이나 잡으면 그 제곱은 $K$에 들지 않을 수 있다' 의 γ = ι(√2) 는 출처 Examples 4.2.11 (i)(p.57)이 최소다항식을 t² − 2 로 구하는 √2 와 같은 수이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Lemma 21.42 앞의 계산 (p.273); 21.5절 Exercises, 연습문제 23 (p.277); 23.5절 Exercises, 연습문제 17, 19 (p.309); 17.6절 Additional Exercises: Solving the Cubic and Quartic Equations, 1번 (p.222)"
    checked: original
    note: "(4)의 근의 공식은 출처 Lemma 21.42 앞의 계산(p.273)이 직선과 원의 교점의 x 좌표를 'x = (−B ± √(B² − 4AC))/2A' 로 적고 그것이 F(√α), α = B² − 4AC > 0 에 든다고 하는 것과 같은 계산이다. 출처는 실수 좌표와 α > 0 에서만 쓴다. (3)은 출처 21.5절 연습문제 23(p.277, 'If [E : F] = 2, show that E is a splitting field of F for some polynomial f(x) ∈ F[x]')과 같은 진술이고, 23.5절 연습문제 19(p.309)는 분해체 안의 차수 2 인 중간체가 분해체임을 묻는다. 23.5절 연습문제 17(p.309)은 표수가 2 가 아닌 체에서 ax² + bx + c 의 분해체가 F(√α), α = b² − 4ac 임을 묻고, (4)의 K(z) = K(δ) 와 δ² = b² − 4ac 가 이것과 같은 내용이다. 17.6절 Additional Exercises 의 1번(p.222)은 ax² + bx + c = 0 을 완전제곱으로 풀어 근의 공식을 얻게 하고 판별식 Δ = b² − 4ac 의 부호로 근을 나누며, (4)의 δ = 2az + b 와 δ² = b² − 4ac 는 그 완전제곱과 같은 계산이다."
  - ref: beck-first-course-complex-analysis
    loc: "1장 연습문제, 'Show that the quadratic formula works' 로 시작하는 연습문제와 그 뒤의 두 연습문제, source/exercises-chap1.ptx:332–349, 350–391, 392–403"
    checked: original
    note: "출처의 연습문제는 실계수 a, b, c(a ≠ 0)에서 az² + bz + c = 0 의 근이 (−b ± √(b² − 4ac))/2a 임을 보이라 하고, 판별식이 음수이면 √(b² − 4ac) = i√(−b² + 4ac) 로 정한다. (4)는 계수가 ℂ 의 부분체 K 에 있는 경우이고, 판별식의 제곱근을 공식으로 정하는 대신 δ = 2az + b 가 δ² = b² − 4ac 를 만족한다는 꼴로 진술한다. 바로 뒤의 연습문제(350–391줄)는 근의 공식으로 z² + 25 = 0 등 실계수 방정식 다섯을 풀게 하고, 연습문제 ex_1_6(392–403줄)은 계수가 복소수인 z² + 2z + (1 − i) = 0 의 해를 모두 구하게 하며 답을 ±e^{iπ/4} − 1 로 적는다. 이 방정식에서 δ = 2z + 2 는 δ² = 4i 를 만족하고, 이것은 (4)를 K = ℂ 에 쓴 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 부분체는 [[subfield|부분체]], 확대체, 유한 확대, 차수 $[L : K]$는 [[extension-field|확대체]]의 것이다. 다항식환과 부정원 $X$는 [[polynomial-ring|다항식환]], 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]], 기약은 [[irreducible-polynomial|기약 다항식]]의 것이다. 대수적, 최소다항식, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], 원소를 붙인 체 $K(\beta)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 것이다. 분해체는 [[splitting-field|분해체]], 체 $\mathbb{C}$와 그 연산은 [[complex-field|복소수체]]의 것이다.

**설정.** $K$는 $\mathbb{C}$의 부분체이다. 복소수 $\beta$가 $K$ 위에서 대수적일 때 $K(\beta)$는 $\mathbb{C}$ 안에서 $K$에 $\beta$를 붙인 체이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(2) = 1 + 1$은 $K$의 원소이고 $0$이 아니므로, $K$에서 $2$로 나눌 수 있다.

1. (차수가 $2$이면 제곱이 밑체에 드는 원소로) $L$이 $\mathbb{C}$의 부분체이고 $K \subseteq L$이며, $L$이 $K$의 유한 확대이고 $[L : K] = 2$라 하자. 그러면 $\beta \in L$, $\beta \notin K$, $\beta^2 \in K$이고 $L = K(\beta)$인 복소수 $\beta$가 있다. 더 자세히, $\alpha \in L$이고 $\alpha \notin K$이면 $\alpha$의 $K$ 위의 최소다항식은 $b, c \in K$에 대하여 $X^2 + bX + c$의 꼴이고, $\beta = \alpha + b/2$가 위의 조건을 만족한다.
2. (제곱이 밑체에 드는 원소) $\beta$가 복소수이고 $\beta^2 \in K$라 하자. 그러면 $\beta$는 $K[X]$의 다항식 $X^2 - \beta^2$의 근이고 $K$ 위에서 대수적이다.
   - (i) $\beta \in K$인 것은 정확히 $K(\beta) = K$일 때이고, 정확히 $[K(\beta) : K] = 1$일 때이다.
   - (ii) $\beta \notin K$이면 $X^2 - \beta^2$은 $K$ 위에서 기약이고 $\beta$의 $K$ 위의 최소다항식이며, $[K(\beta) : K] = 2$이고 $\beta \ne -\beta$이다.
   - (iii) 따라서 $K(\beta)$는 $K$의 유한 확대이고 $[K(\beta) : K]$는 $1$이거나 $2$이다.
3. (분해체) (2)의 $\beta$에 대하여 $X^2 - \beta^2$의 $\mathbb{C}$ 안의 근 전체의 집합은 $\{\beta, -\beta\}$이고, $K(\beta)$는 $K$ 위에서 $X^2 - \beta^2$의 분해체이다. 따라서 (1)의 $L$은 $K$ 위에서 $X^2 - \beta^2$의 분해체이다.
4. (이차방정식) $a, b, c \in K$이고 $a \ne 0$이며, 복소수 $z$가 $az^2 + bz + c = 0$을 만족한다고 하자. $\delta = 2az + b$로 두면
   $$
   \delta^2 = b^2 - 4ac, \qquad z = \frac{\delta - b}{2a}
   $$
   이다. $z$와 $\delta$는 $K$ 위에서 대수적이고 $K(z) = K(\delta)$이며, $[K(z) : K]$는 $1$이거나 $2$이다.
:::

:::english
Fields are as in "Units and Fields"; subfields, extension fields, finite extensions and the degree $[L : K]$ are as in the entries on subfields and extension fields. Polynomial rings, degrees, values and roots, and irreducibility are as in the corresponding entries. Algebraic elements, minimal polynomials and the degree of an element are as in "Algebraic Elements and Minimal Polynomials", and $K(\beta)$ as in "Simple Algebraic Extensions". Splitting fields are as in "Splitting Field", and the field $\mathbb{C}$ as in "The Field of Complex Numbers".

**Setting.** $K$ is a subfield of $\mathbb{C}$. For a complex number $\beta$ algebraic over $K$, $K(\beta)$ is the field obtained by adjoining $\beta$ to $K$ inside $\mathbb{C}$. By (1)(i) of "Splitting Fields inside ℂ", $\iota(2) = 1 + 1$ lies in $K$ and is nonzero, so one may divide by $2$ in $K$.

1. (Degree two gives an element whose square lies in the base) Let $L$ be a subfield of $\mathbb{C}$ with $K \subseteq L$, $L$ a finite extension of $K$ and $[L : K] = 2$. Then there is a complex number $\beta$ with $\beta \in L$, $\beta \notin K$, $\beta^2 \in K$ and $L = K(\beta)$. More precisely, if $\alpha \in L$ and $\alpha \notin K$, then the minimal polynomial of $\alpha$ over $K$ is $X^2 + bX + c$ for some $b, c \in K$, and $\beta = \alpha + b/2$ has these properties.
2. (Elements whose square lies in the base) Let $\beta$ be a complex number with $\beta^2 \in K$. Then $\beta$ is a root of the polynomial $X^2 - \beta^2 \in K[X]$ and is algebraic over $K$.
   - (i) $\beta \in K$ exactly when $K(\beta) = K$, and exactly when $[K(\beta) : K] = 1$.
   - (ii) If $\beta \notin K$, then $X^2 - \beta^2$ is irreducible over $K$ and is the minimal polynomial of $\beta$ over $K$, $[K(\beta) : K] = 2$, and $\beta \ne -\beta$.
   - (iii) Hence $K(\beta)$ is a finite extension of $K$ and $[K(\beta) : K]$ is $1$ or $2$.
3. (Splitting field) For $\beta$ as in (2), the set of roots of $X^2 - \beta^2$ in $\mathbb{C}$ is $\{\beta, -\beta\}$, and $K(\beta)$ is a splitting field of $X^2 - \beta^2$ over $K$. Hence the field $L$ of (1) is a splitting field of $X^2 - \beta^2$ over $K$.
4. (Quadratic equations) Let $a, b, c \in K$ with $a \ne 0$, and let a complex number $z$ satisfy $az^2 + bz + c = 0$. With $\delta = 2az + b$,
   $$
   \delta^2 = b^2 - 4ac, \qquad z = \frac{\delta - b}{2a}.
   $$
   Both $z$ and $\delta$ are algebraic over $K$, $K(z) = K(\delta)$, and $[K(z) : K]$ is $1$ or $2$.
:::

## 직관

차수가 $2$인 확대 $L$에서는 $K$ 밖의 원소를 하나만 잡아도 그것을 붙인 체가 이미 $L$ 전체입니다. 그 원소 $\alpha$는 $K$ 위의 이차식 $X^2 + bX + c$의 근이고, 학교에서 하던 "완전제곱 꼴 만들기" $\alpha^2 + b\alpha + c = (\alpha + b/2)^2 - (b^2/4 - c)$를 하면 일차항이 사라집니다. 그래서 $\beta = \alpha + b/2$는 제곱이 $K$에 드는 원소가 되고, $\alpha$와 $\beta$는 $K$의 원소만큼만 차이 나므로 붙인 체도 같습니다((1)). 이렇게 차수가 $2$인 확대는 언제나 "$K$의 어떤 원소의 제곱근 하나를 붙인 것"입니다.

거꾸로 제곱이 $K$에 드는 $\beta$를 붙이면 차수는 $1$ 아니면 $2$입니다((2)). $\beta$가 이미 $K$에 있으면 아무것도 늘지 않고, 그렇지 않으면 $\pm\beta$ 둘이 $X^2 - \beta^2$의 근이므로 두 근을 모두 붙인 분해체가 됩니다((3)). (4)는 이차방정식의 근의 공식을 체의 말로 옮긴 것입니다. 판별식의 제곱근을 공식으로 고르는 대신, 근 $z$로부터 $\delta = 2az + b$를 만들면 $\delta$가 판별식 $b^2 - 4ac$의 제곱근 가운데 하나가 됩니다.

## 증명

:::idea
(1)은 $K$ 밖의 원소 하나를 붙이면 차수의 곱셈 공식에 의해 $L$ 전체가 되고, 그 최소다항식에서 완전제곱 꼴을 만든다. (2)는 이차식이 $K$에 근이 없으면 기약이라는 판정이다. (4)는 $4a$를 곱해 완전제곱 꼴을 만드는 계산이다.
:::

:::hint
(2)의 (ii)에서 $c \in K$가 $c^2 = \beta^2$을 만족하면 $(c - \beta)(c + \beta) = 0$이므로 $\beta = c$이거나 $\beta = -c$이고, 어느 쪽이든 $\beta \in K$입니다.
:::

:::proof
먼저 쓰는 사실을 적는다. $K$가 $\mathbb{C}$의 부분체이고 $\beta$가 복소수이면, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K(\beta)$는 $K[X]$의 다항식 $g$에 대한 값 $g(\beta)$ 전체이다. $\beta$가 $\mathbb{C}$의 부분체 $L$의 원소이고 $K \subseteq L$이면, [[subfield|부분체]]의 (3)의 (iii), (iv)에 의해 그 값은 $L$에서 계산하든 $\mathbb{C}$에서 계산하든 같다. 따라서 $\beta$가 $K$ 위에서 대수적인지, $\beta$의 $K$ 위의 최소다항식, $K(\beta)$와 $[K(\beta) : K]$는 둘러싸는 체를 $L$로 두든 $\mathbb{C}$로 두든 같다. 이하 이것을 따로 말하지 않는다. 또 [[subfield|부분체]]의 (5)의 (i)에 의해 $K$는 체 $L$의 부분체이다.

**2.** $X^2 - \beta^2$은 $K[X]$의 모닉 다항식이고 $\deg(X^2 - \beta^2) = 2$이며, $\beta$를 넣은 값은 $\beta^2 - \beta^2 = 0$이다. 따라서 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (1)에 의해 $\beta$는 $K$ 위에서 대수적이다.

(i) [[simple-algebraic-extension|단순 대수적 확대]]의 (4)가 바로 이것이다.

(ii) $\beta \notin K$라 하자. $X^2 - \beta^2$이 $K$ 안에 근 $c$를 가진다면 $c^2 = \beta^2$이므로
$$
(c - \beta)(c + \beta) = c^2 - \beta^2 = 0
$$
이고, 체 $\mathbb{C}$에는 영인자가 없으므로([[field|가역원과 체]]의 (3)) $\beta = c$이거나 $\beta = -c$이다. $c \in K$이므로 어느 쪽이든 $\beta \in K$가 되어 가정에 어긋난다. 따라서 $X^2 - \beta^2$은 $K$ 안에 근이 없고, 차수가 $2$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $K$ 위에서 기약이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 이것은 $\beta$의 $K$ 위의 최소다항식이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[K(\beta) : K] = 2$이다. $\beta = -\beta$이면 $\iota(2)\beta = \beta + \beta = 0$이고 $\iota(2) \ne 0$이므로 $\beta = 0 \in K$가 되어 가정에 어긋난다. 따라서 $\beta \ne -\beta$이다.

(iii) 단순 대수적 확대의 (3)의 (iii)에 의해 $K(\beta)$는 $K$의 유한 확대이다. $\beta \in K$이면 (i)에 의해 차수가 $1$이고, $\beta \notin K$이면 (ii)에 의해 차수가 $2$이다.

**1.** [[extension-field|확대체]]의 (2)의 (ii)에 의해 $[L : K] = 2 \ne 1$이므로 $L \ne K$이다. $K \subseteq L$이므로 $\alpha \in L$이고 $\alpha \notin K$인 원소 $\alpha$가 있다. 이런 $\alpha$를 하나 두자. [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $\alpha$는 $K$ 위에서 대수적이고, $2$는 소수이며 $\alpha \notin K$이므로 [[tower-law|차수의 곱셈 공식]]의 (6)에 의해 $L = K(\alpha)$이다. 따라서 [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $\alpha$의 $K$ 위의 최소다항식 $m$은 차수가 $2$인 모닉 다항식이고, $b, c \in K$에 대하여 $m = X^2 + bX + c$이다. $m(\alpha) = 0$이다.

$\beta = \alpha + b/2$로 두자. $b/2 \in K \subseteq L$이므로 $\beta \in L$이다.
$$
\begin{aligned}
\beta^2 &= \alpha^2 + b\alpha + \tfrac{b^2}{4} \\
&= (\alpha^2 + b\alpha + c) + \tfrac{b^2}{4} - c \\
&= \tfrac{b^2}{4} - c
\end{aligned}
$$
이고 $b^2/4 - c \in K$이므로 $\beta^2 \in K$이다. $\beta \in K$이면 $\alpha = \beta - b/2 \in K$가 되어 어긋나므로 $\beta \notin K$이다. $\beta \in K(\alpha)$이고 $\alpha = \beta - b/2 \in K(\beta)$이므로, 단순 대수적 확대의 (1)(가장 작은 부분체)을 두 번 쓰면 $K(\beta) \subseteq K(\alpha)$이고 $K(\alpha) \subseteq K(\beta)$이다. 따라서 $L = K(\alpha) = K(\beta)$이다.

**3.** 복소수 $w$를 $X^2 - \beta^2$에 넣은 값은 $w^2 - \beta^2 = (w - \beta)(w + \beta)$이므로, $w$가 이 다항식의 근인 것은 정확히 $(w - \beta)(w + \beta) = 0$일 때, 곧 체에 영인자가 없으므로 $w = \beta$이거나 $w = -\beta$일 때이다. 따라서 근 전체의 집합은 $R = \{\beta, -\beta\}$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (ii), (iii)에 의해 $K(R) = K(\beta, -\beta)$는 $K$ 위에서 $X^2 - \beta^2$의 분해체이다. $-\beta \in K(\beta)$이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (i), (ii)에 의해 $K(\beta, -\beta) = K(\beta)(-\beta) = K(\beta)$이다. 마지막 문장은 (1)의 $L = K(\beta)$에 이것을 쓴 것이다.

**4.** $\iota(4) = \iota(2)\iota(2) \ne 0$이므로
$$
\begin{aligned}
\delta^2 &= 4a^2z^2 + 4abz + b^2 \\
&= 4a(az^2 + bz + c) + b^2 - 4ac \\
&= b^2 - 4ac
\end{aligned}
$$
이다. $2a \ne 0$이므로 $\delta - b = 2az$에서 $z = (\delta - b)/(2a)$이다. $\delta^2 \in K$이므로 (2)에 의해 $\delta$는 $K$ 위에서 대수적이고 $[K(\delta) : K]$는 $1$이거나 $2$이다. $z \in K(\delta)$이고 $K(\delta)$는 $K$의 유한 확대이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $z$는 $K$ 위에서 대수적이다. $z \in K(\delta)$이고 $\delta = 2az + b \in K(z)$이므로, (1)의 증명과 같이 단순 대수적 확대의 (1)을 두 번 쓰면 $K(z) = K(\delta)$이다.
:::

## 예시와 반례

:::example[$\mathbb{Q}$에 $\omega_3$을 붙인 체]
$K = \iota(\mathbb{Q})$로 두고, [[roots-of-unity|1의 거듭제곱근]]의 $\omega_3$을 봅니다. 같은 항목의 (6)에 의해 $1 + \omega_3 + \omega_3^2 = 0$이므로 $\omega_3$은 $a = b = c = 1$인 $az^2 + bz + c = 0$을 만족합니다. (4)에 의해 $\delta = 2\omega_3 + 1$은 $\delta^2 = 1 - 4 = -3$을 만족하고 $K(\omega_3) = K(\delta)$입니다. $\delta \in K$라면 $\delta = \iota(q)$인 유리수 $q$가 있어 $\iota(q^2) = \iota(-3)$, 곧 $\iota$가 단사이므로 $q^2 = -3$이 되는데, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 실수의 제곱은 $0$ 이상이므로 그럴 수 없습니다. 따라서 (2)의 (ii)에 의해 $[K(\omega_3) : K] = 2$이고, $\delta$의 최소다항식은 $X^2 + 3$입니다.
:::

:::counterexample[$K$ 밖의 원소를 아무것이나 잡으면 그 제곱은 $K$에 들지 않을 수 있다]
(1)에서 $\alpha$ 자신의 제곱은 $K$에 들지 않을 수 있으므로 $b/2$를 더하는 단계가 필요합니다. $K = \iota(\mathbb{Q})$, $\gamma = \iota(\sqrt{2})$로 두면 $\gamma^2 = \iota(2) \in K$이고 [[square-root-exists|제곱근의 존재]]의 (3)에 의해 $\sqrt{2}$는 무리수이고 $\iota$는 단사이므로 $\gamma \notin K$입니다. (2)의 (ii)에 의해 $L = K(\gamma)$는 $[L : K] = 2$입니다. $\alpha = (1 + \gamma)/2$는 $L$의 원소이고 $K$에 들지 않으며
$$
\alpha^2 = \tfrac{3}{4} + \tfrac{1}{2}\gamma
$$
입니다. $\alpha^2 \in K$라면 $\tfrac{1}{2}\gamma = \alpha^2 - \tfrac{3}{4} \in K$이므로 $\gamma \in K$가 되어 어긋납니다. 따라서 $\alpha^2 \notin K$입니다. $\alpha^2 - \alpha - \tfrac{1}{4} = 0$입니다. (1)에 의해 $\alpha$의 최소다항식은 차수가 $2$인 모닉 다항식이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (iii)에 의해 그것은 $X^2 - X - \tfrac{1}{4}$이고($b = -1$), $\beta = \alpha - \tfrac{1}{2} = \tfrac{1}{2}\gamma$는 $\beta^2 = \tfrac{1}{2} \in K$를 만족합니다.
:::

## 확인 질문

:::check[$K = \iota(\mathbb{Q})(i)$이고 $\beta = 1 + i$이면 $[K(\beta) : K]$는 얼마인가?]
$1$입니다. $\beta^2 = 1 + 2i + i^2 = 2i \in K$이므로 (2)를 쓸 수 있고, $\beta = 1 + i$는 이미 $K$의 원소이므로 (2)의 (i)에 의해 $K(\beta) = K$입니다. 제곱이 $K$에 든다는 것만으로는 차수가 $2$가 되지 않습니다.
:::

:::check[$K = \iota(\mathbb{Q})$이고 $\beta = \iota(\sqrt{2})\, i$이면 $\beta$의 $K$ 위의 최소다항식은 무엇인가?]
$X^2 + 2$입니다. $\beta^2 = \iota(2)\, i^2 = -2 \in K$입니다. $\beta$는 허수부가 $\sqrt{2} \ne 0$이므로 실수인 복소수가 아니고, $K$의 원소는 모두 실수인 복소수이므로([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)) $\beta \notin K$입니다. (2)의 (ii)에 의해 최소다항식은 $X^2 - \beta^2 = X^2 + 2$입니다.
:::
