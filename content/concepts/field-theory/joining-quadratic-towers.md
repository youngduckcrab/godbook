---
title: 이차 탑 잇기
title_en: Joining Quadratic Towers
aliases: [이차 탑 이어 붙이기, 이차 탑 합치기, 이차 탑 안에 있는 수의 체, 제곱근에 닫힌 가장 작은 부분체, merging iterated quadratic extensions, Pythagorean closure]
kind: theorem
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "ℂ 의 부분체 F 의 이차 탑은 이어 붙일 수 있고, 두 이차 탑의 근호를 차례로 늘어놓으면 두 꼭대기를 모두 품는 이차 탑이 된다. 그래서 F 위의 이차 탑 안에 있는 복소수 전체는 F 를 포함하고 제곱근에 닫힌 ℂ 의 가장 작은 부분체이다. F 가 켤레에 닫혀 있으면 근호를 켤레로 바꾼 열도 이차 탑이고, 이 집합은 켤레에 닫혀 있다."
requires: [function, mathematical-induction, rational-and-irrational-numbers, square-root-exists, ring, field, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, complex-number, complex-field, complex-conjugate, radical-extension, quadratic-tower, degree-in-a-quadratic-tower]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Lemma 5.3.6 과 그 증명, Lemma 5.3.8 과 그 증명 (p.79); Digression 5.3.14 (p.82); 8.2절 The theorem, Example 8.2.5 (pp.121–122)"
    checked: original
    note: "(2)는 출처 Lemma 5.3.8(p.79, 'Let K and L be subfields of R such that the extensions K : Q and L : Q are iterated quadratic. Then there is some subfield M of R such that the extension M : Q is iterated quadratic and K, L ⊆ M')을 ℂ 의 아무 부분체 F 를 밑체로 둔 것이다. 출처의 증명은 합성체 KL_j 의 사슬을 만들고 Lemma 5.3.6([LL′ : L′] ∈ {1, 2})으로 단계의 차수가 1 또는 2 임을 보인 뒤 같은 체가 되풀이되는 단계를 지운다. 이 항목의 증명은 둘째 탑의 근호를 첫째 탑의 꼭대기에 차례로 붙이고, 제곱이 앞 체에 든다는 것을 '붙인 체는 가장 작은 부분체' 로 확인한다. (3)은 출처 Digression 5.3.14(p.82)가 Stewart 를 인용하며 'the smallest subfield of C closed under taking square roots … can also be described as the set of complex numbers contained in some iterated quadratic extension of Q' 라고 진술만 하는 것을 밑체 F 에서 증명한 것이다. 출처는 Example 5.3.2 뒤(p.78)에서 √(√2 + √3) 를 품는 iterated quadratic extension 과 √(√5 + √7) 을 품는 것이 있을 때 둘을 함께 품는 것이 있는가를 묻고 Lemma 5.3.8 로 답한다. 확인 질문 '(2)에서 둘째 탑의 근호 $\\gamma_j$를 새 탑에서 붙일 때 단계의 차수는 늘 $2$인가?' 는 출처 Exercise 5.3.7(p.79, Lemma 5.3.6 에서 [LL′ : L′] = 2 인 예와 1 인 예를 찾으라는 것)과 같은 발상이다. 예시 '두 탑을 합친 탑의 꼭대기' 의 두 꼭대기 ℚ(i), ℚ(√2 i) 와 합친 꼭대기 ℚ(√2, i) 는 출처 Example 8.2.5 의 중간체 그림 (8.3)(p.122)에 있는 체들이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 (p.273); 23.2절 The Fundamental Theorem, Example 23.25 와 Figure 23.26 (pp.301–302)"
    checked: original
    note: "출처 Theorem 21.43(p.273)의 체의 열 'Q = F_0 ⊂ F_1 ⊂ ⋯ ⊂ F_k such that F_i = F_{i−1}(√α_i)' 는 이 사이트의 이차 탑에 해당하고, 출처의 증명은 이 열의 존재를 Lemma 21.42 의 직접적 결과라고만 적는다. 두 열을 합치는 단계는 출처의 증명에 적혀 있지 않다. 예시 '두 탑을 합친 탑의 꼭대기' 의 체 ℚ(i), ℚ(√2 i), ℚ(√2, i) 는 출처 Example 23.25 의 Figure 23.26(a)(p.302)에 ℚ(∜2, i) 의 중간체로 그려져 있다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
부분체는 [[subfield|부분체]]의 것이고, 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\beta)$는 [[simple-algebraic-extension|단순 대수적 확대]], $F(\alpha_1, \dots, \alpha_n)$은 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 것이다. 켤레복소수 $\overline{z}$와 켤레를 취하는 함수는 [[complex-conjugate|켤레복소수]]의 것이다. 이차 탑, 근호, 꼭대기, "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이다.

**설정.** $F$는 $\mathbb{C}$의 부분체이다.

1. (이어 붙이기) $F_0, \dots, F_r$과 $\beta_1, \dots, \beta_r$이 $F$의 이차 탑이고 그 꼭대기를 $E = F_r$이라 하며, $E_0, \dots, E_s$와 $\gamma_1, \dots, \gamma_s$가 $E$의 이차 탑이라 하자. $0 \le i \le r$이면 $H_i = F_i$, $1 \le j \le s$이면 $H_{r+j} = E_j$로 두고, $1 \le i \le r$이면 $\delta_i = \beta_i$, $1 \le j \le s$이면 $\delta_{r+j} = \gamma_j$로 두자. 그러면 $H_0, \dots, H_{r+s}$와 $\delta_1, \dots, \delta_{r+s}$는 $F$의 길이 $r + s$인 이차 탑이고, 그 꼭대기는 $E_s$이다.
2. (합치기) $F_0, \dots, F_r$과 $\beta_1, \dots, \beta_r$, 그리고 $G_0, \dots, G_s$와 $\gamma_1, \dots, \gamma_s$가 모두 $F$의 이차 탑이라 하자. 그러면 $\gamma_1, \dots, \gamma_s$는 $F_r$ 위에서 대수적이고, $0 \le j \le s$이면 $H_j = F_r(\gamma_1, \dots, \gamma_j)$로 둔 열과 $\gamma_1, \dots, \gamma_s$는 $F_r$의 이차 탑이다. 이것을 (1)로 첫째 탑 뒤에 이어 붙인 것은, 근호가 $\beta_1, \dots, \beta_r, \gamma_1, \dots, \gamma_s$이고 꼭대기가
   $$
   H_s = F(\beta_1, \dots, \beta_r, \gamma_1, \dots, \gamma_s)
   $$
   인 $F$의 길이 $r + s$인 이차 탑이며, $F_r \subseteq H_s$이고 $G_s \subseteq H_s$이다. 특히 복소수 $z$와 $w$가 각각 $F$ 위의 이차 탑 안에 있으면, 꼭대기가 $z$와 $w$를 모두 원소로 갖는 $F$의 이차 탑이 있다.
3. (이차 탑 안에 있는 수 전체) $F$ 위의 이차 탑 안에 있는 복소수 전체의 집합을 $S$라 하자.
   - (i) $S$는 $\mathbb{C}$의 부분체이고 $F \subseteq S$이다. $F$의 모든 이차 탑의 꼭대기는 $S$에 포함된다.
   - (ii) (제곱근에 닫혀 있다) $z \in S$이고 복소수 $w$가 $w^2 = z$를 만족하면 $w \in S$이다.
   - (iii) (가장 작다) $K$가 $\mathbb{C}$의 부분체이고 $F \subseteq K$이며, $z \in K$이고 $w^2 = z$인 모든 복소수 $w$가 $K$에 든다고 하자. 그러면 $S \subseteq K$이다. 따라서 $S$는 $F$를 포함하고 (ii)의 성질을 갖는 $\mathbb{C}$의 부분체 가운데 가장 작은 것이다.
4. (켤레) $z \in F$이면 $\overline{z} \in F$라고 하자.
   - (i) $F_0, \dots, F_r$과 $\beta_1, \dots, \beta_r$이 $F$의 이차 탑이면, $0 \le i \le r$마다 $F_i' = \{\overline{z} : z \in F_i\}$로 둔 열과 $\overline{\beta_1}, \dots, \overline{\beta_r}$은 $F$의 이차 탑이고, 그 꼭대기는 $F_r' = \{\overline{z} : z \in F_r\}$이다. 기호 $F_i'$은 이 항목 안에서만 쓴다.
   - (ii) (3)의 $S$에 대하여, $z \in S$이면 $\overline{z} \in S$이다.
:::

:::english
Subfields are as in "Subfield"; algebraic elements as in "Algebraic Elements and Minimal Polynomials", $F(\beta)$ as in "Simple Algebraic Extensions", and $F(\alpha_1, \dots, \alpha_n)$ as in (1) of "Finite Extensions and Algebraic Extensions". The complex conjugate $\overline{z}$ and the conjugation map are as in "Complex Conjugate". Quadratic towers, radicals, tops and "lies in a quadratic tower over $F$" are as in "Quadratic Towers".

**Setting.** $F$ is a subfield of $\mathbb{C}$.

1. (Concatenation) Let $F_0, \dots, F_r$ with $\beta_1, \dots, \beta_r$ be a quadratic tower of $F$ with top $E = F_r$, and let $E_0, \dots, E_s$ with $\gamma_1, \dots, \gamma_s$ be a quadratic tower of $E$. Put $H_i = F_i$ for $0 \le i \le r$ and $H_{r+j} = E_j$ for $1 \le j \le s$, and $\delta_i = \beta_i$ for $1 \le i \le r$ and $\delta_{r+j} = \gamma_j$ for $1 \le j \le s$. Then $H_0, \dots, H_{r+s}$ with $\delta_1, \dots, \delta_{r+s}$ is a quadratic tower of $F$ of length $r + s$ with top $E_s$.
2. (Merging) Let $F_0, \dots, F_r$ with $\beta_1, \dots, \beta_r$ and $G_0, \dots, G_s$ with $\gamma_1, \dots, \gamma_s$ both be quadratic towers of $F$. Then $\gamma_1, \dots, \gamma_s$ are algebraic over $F_r$, and the sequence $H_j = F_r(\gamma_1, \dots, \gamma_j)$ for $0 \le j \le s$ with $\gamma_1, \dots, \gamma_s$ is a quadratic tower of $F_r$. Concatenating it after the first tower by (1) gives a quadratic tower of $F$ of length $r + s$ with radicals $\beta_1, \dots, \beta_r, \gamma_1, \dots, \gamma_s$ and top
   $$
   H_s = F(\beta_1, \dots, \beta_r, \gamma_1, \dots, \gamma_s),
   $$
   and $F_r \subseteq H_s$, $G_s \subseteq H_s$. In particular, if complex numbers $z$ and $w$ each lie in a quadratic tower over $F$, then there is a quadratic tower of $F$ whose top contains both $z$ and $w$.
3. (All numbers in quadratic towers) Let $S$ be the set of complex numbers that lie in a quadratic tower over $F$.
   - (i) $S$ is a subfield of $\mathbb{C}$ with $F \subseteq S$. The top of every quadratic tower of $F$ is contained in $S$.
   - (ii) (Closed under square roots) If $z \in S$ and a complex number $w$ satisfies $w^2 = z$, then $w \in S$.
   - (iii) (Smallest) Let $K$ be a subfield of $\mathbb{C}$ with $F \subseteq K$ such that every complex number $w$ with $w^2 = z$ for some $z \in K$ lies in $K$. Then $S \subseteq K$. Hence $S$ is the smallest subfield of $\mathbb{C}$ containing $F$ with the property (ii).
4. (Conjugation) Suppose that $z \in F$ implies $\overline{z} \in F$.
   - (i) If $F_0, \dots, F_r$ with $\beta_1, \dots, \beta_r$ is a quadratic tower of $F$, then the sequence $F_i' = \{\overline{z} : z \in F_i\}$ for $0 \le i \le r$ with $\overline{\beta_1}, \dots, \overline{\beta_r}$ is a quadratic tower of $F$, with top $F_r' = \{\overline{z} : z \in F_r\}$. The notation $F_i'$ is used only in this entry.
   - (ii) For the set $S$ of (3), if $z \in S$ then $\overline{z} \in S$.
:::

## 직관

이차 탑은 제곱근을 하나씩 붙여 가는 기록이므로, 한 기록 뒤에 다른 기록을 그대로 이어 쓸 수 있습니다((1)). 두 탑을 합칠 때도 같습니다. 첫째 탑으로 꼭대기 $F_r$까지 간 다음, 둘째 탑의 근호 $\gamma_1, \gamma_2, \dots$를 같은 순서로 붙입니다. 둘째 탑에서 $\gamma_j^2$은 $F(\gamma_1, \dots, \gamma_{j-1})$에 들었는데, 이 체는 $F_r(\gamma_1, \dots, \gamma_{j-1})$ 안에 있으므로 $\gamma_j$는 새 탑에서도 여전히 "앞 체의 원소의 제곱근"입니다((2)). 밑체가 더 커져서 몇몇 단계의 차수가 $1$로 줄 수는 있지만, 이차 탑은 그런 단계를 허락합니다.

그래서 이차 탑 안에 있는 수들은 서로 더하고 곱하고 나누어도 여전히 이차 탑 안에 있고, 제곱근을 하나 더 붙여도 그렇습니다((3)). 거꾸로 $F$를 포함하고 제곱근에 닫힌 부분체는 이차 탑의 단계를 하나씩 따라가며 꼭대기를 품게 되므로, 이 집합은 "$F$에서 출발해 사칙연산과 제곱근만으로 얻는 수 전체"입니다.

## 증명

:::idea
(1)은 정의를 확인하는 것이다. (2)의 핵심은 붙인 체가 가장 작은 부분체라는 것으로 $\gamma_j^2$이 새 탑의 앞 체에 든다는 것을 보이는 것이다. (3)은 (2)와 부분체 판정법, (4)는 켤레를 취하는 함수가 환 동형사상이라는 것이다.
:::

:::hint
(3)의 (iii)은 $F$의 이차 탑 하나를 잡고 $F_i \subseteq K$를 $i$에 대한 귀납으로 보이면 됩니다. $\beta_i^2 \in F_{i-1} \subseteq K$이므로 가정에 의해 $\beta_i \in K$입니다.
:::

:::proof
**1.** $H_0 = F_0 = F$이다. $1 \le i \le r$이면 $\delta_i^2 = \beta_i^2 \in F_{i-1} = H_{i-1}$이고 $H_i = F_i = F_{i-1}(\beta_i) = H_{i-1}(\delta_i)$이다. $1 \le j \le s$이면 $H_{r+j-1}$은 $j = 1$일 때 $F_r = E = E_0$이고 $j \ge 2$일 때 $E_{j-1}$이므로 어느 경우든 $H_{r+j-1} = E_{j-1}$이다. 따라서 $\delta_{r+j}^2 = \gamma_j^2 \in E_{j-1} = H_{r+j-1}$이고 $H_{r+j} = E_j = E_{j-1}(\gamma_j) = H_{r+j-1}(\delta_{r+j})$이다. 이것이 이차 탑의 조건이고, 꼭대기는 $H_{r+s}$이다. $s \ge 1$이면 이것은 $E_s$이고, $s = 0$이면 $H_r = F_r = E = E_0$이다.

**2.** [[quadratic-tower|이차 탑]]의 (1)에 의해 $\beta_1, \dots, \beta_r$과 $\gamma_1, \dots, \gamma_s$는 모두 $F$ 위에서 대수적이고, $F_r = F(\beta_1, \dots, \beta_r)$이며 $0 \le j \le s$에서 $G_j = F(\gamma_1, \dots, \gamma_j)$이고, $F \subseteq F_r$이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (7)에 의해 $\gamma_1, \dots, \gamma_s$는 $F_r$ 위에서도 대수적이므로, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (i)에 의해 $H_j = F_r(\gamma_1, \dots, \gamma_j)$가 정해지고 $H_0 = F_r$이며, $1 \le j \le s$이면 $H_j = H_{j-1}(\gamma_j)$이다.

$1 \le j \le s$라 하자. 같은 항목의 (1)의 (ii)에 의해 $H_{j-1}$은 $F_r$을 포함하고 $\gamma_1, \dots, \gamma_{j-1}$을 원소로 갖는 $\mathbb{C}$의 부분체이다. $F \subseteq F_r \subseteq H_{j-1}$이므로, 다시 (1)의 (ii)(가장 작은 부분체)에 의해 $G_{j-1} = F(\gamma_1, \dots, \gamma_{j-1}) \subseteq H_{j-1}$이다. 둘째 탑이 이차 탑이므로 $\gamma_j^2 \in G_{j-1} \subseteq H_{j-1}$이다. 따라서 $H_0, \dots, H_s$와 $\gamma_1, \dots, \gamma_s$는 $F_r$의 이차 탑이다.

(1)에 의해 첫째 탑 뒤에 이것을 이어 붙인 열은 $F$의 길이 $r + s$인 이차 탑이고 꼭대기는 $H_s$이다. 같은 (1)의 (ii)에 의해 $F_r \subseteq H_s$이고, 앞 문단과 같은 논법으로 $G_s = F(\gamma_1, \dots, \gamma_s) \subseteq H_s$이다. $F_r = F(\beta_1, \dots, \beta_r)$이므로 유한 확대와 대수적 확대의 (1)의 (iv)에 의해 $H_s = F(\beta_1, \dots, \beta_r, \gamma_1, \dots, \gamma_s)$이다.

마지막 문장: $z$를 꼭대기에 갖는 탑과 $w$를 꼭대기에 갖는 탑을 각각 첫째, 둘째 탑으로 두면, 합친 탑의 꼭대기 $H_s$는 $F_r$과 $G_s$를 포함하므로 $z$와 $w$를 모두 원소로 갖는다.

**3.** (i) 정의에 의해 $F$의 이차 탑의 꼭대기의 모든 원소는 $S$에 든다. [[quadratic-tower|이차 탑]]의 (4)에 의해 $F \subseteq S$이고, 특히 $1 \in S$이다. $z, w \in S$라 하자. (2)에 의해 꼭대기 $T$가 $z$와 $w$를 모두 원소로 갖는 $F$의 이차 탑이 있다. $T$는 $\mathbb{C}$의 부분체이므로 [[subfield|부분체]]의 (1)에 의해 $z - w$, $zw \in T$이고, $z \ne 0$이면 $z^{-1} \in T$이다. $T \subseteq S$이므로 이것들은 $S$의 원소이다. 부분체의 (1)에 의해 $S$는 $\mathbb{C}$의 부분체이다.

(ii) $z \in S$이므로 꼭대기가 $z$를 원소로 갖는 $F$의 이차 탑 $F_0, \dots, F_r$, $\beta_1, \dots, \beta_r$이 있다. $w^2 = z \in F_r$이므로 $w$는 $F_r$ 위에서 대수적이고([[radical-extension|근호 확대]]의 (1)의 (i)), $F_r$, $F_r(w)$와 $w$는 $F_r$의 길이 $1$인 이차 탑이다. (1)로 이어 붙이면 꼭대기가 $F_r(w)$인 $F$의 이차 탑이 되고 $w \in F_r(w)$이므로 $w \in S$이다.

(iii) $z \in S$라 하고, 꼭대기가 $z$를 원소로 갖는 $F$의 이차 탑 $F_0, \dots, F_r$, $\beta_1, \dots, \beta_r$을 잡자. $0 \le i \le r$에서 $F_i \subseteq K$임을 $i$에 대한 귀납으로 보인다. $F_0 = F \subseteq K$이다. $1 \le i \le r$이고 $F_{i-1} \subseteq K$이면 $\beta_i^2 \in F_{i-1} \subseteq K$이므로 $K$에 대한 가정에 의해 $\beta_i \in K$이다. $K$는 $F_{i-1}$과 $\beta_i$를 포함하는 $\mathbb{C}$의 부분체이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F_i = F_{i-1}(\beta_i) \subseteq K$이다. 따라서 $z \in F_r \subseteq K$이다. 마지막 문장은 (i), (ii)와 이것을 합친 것이다.

**4.** 켤레를 취하는 함수를 이 증명에서 $\rho : \mathbb{C} \to \mathbb{C}$로 쓴다. [[complex-conjugate|켤레복소수]]의 (6)에 의해 $\rho$는 환 동형사상이고 $\rho(\rho(z)) = z$이다. 따라서 $\rho$는 단사인 환 준동형이고, $F_i' = \rho(F_i)$이다.

(i) 가정에 의해 $\rho(F) \subseteq F$이고, $w \in F$이면 $\overline{w} \in F$이며 $w = \rho(\overline{w})$이므로 $F \subseteq \rho(F)$이다. 따라서 $F_0' = \rho(F) = F$이다. [[extension-field|확대체]]의 (5)의 (i)에 의해 모든 $F_i'$은 $\mathbb{C}$의 부분체이다. $1 \le i \le r$이라 하자. 켤레복소수의 (2)에 의해 $\overline{\beta_i}^{\,2} = \overline{\beta_i^2}$이고 $\beta_i^2 \in F_{i-1}$이므로 $\overline{\beta_i}^{\,2} \in F_{i-1}'$이다. $\beta_i$는 $F_{i-1}$ 위에서 대수적이므로([[radical-extension|근호 확대]]의 (1)의 (i)), [[simple-algebraic-extension|단순 대수적 확대]]의 (5)를 $E = E' = \mathbb{C}$, $\tau = \rho$, 밑체 $F_{i-1}$, $\alpha = \beta_i$로 두고 쓰면
$$
F_i' = \rho\bigl(F_{i-1}(\beta_i)\bigr) = F_{i-1}'(\overline{\beta_i})
$$
이다. 따라서 $F_0', \dots, F_r'$과 $\overline{\beta_1}, \dots, \overline{\beta_r}$은 $F$의 이차 탑이고 꼭대기는 $F_r'$이다.

(ii) $z \in S$이면 꼭대기 $F_r$이 $z$를 원소로 갖는 $F$의 이차 탑이 있고, (i)에 의해 꼭대기가 $F_r'$인 $F$의 이차 탑이 있다. $\overline{z} \in F_r'$이므로 $\overline{z} \in S$이다.
:::

## 예시와 반례

:::example[두 탑을 합친 탑의 꼭대기]
$F = \iota(\mathbb{Q})$로 두고, 근호 $i$ 하나로 된 탑과 근호 $\gamma = \iota(\sqrt{2})\, i$ 하나로 된 탑을 생각합니다. $i^2 = -1$, $\gamma^2 = -2$는 $F$에 들므로 둘 다 $F$의 길이 $1$인 이차 탑이고, 꼭대기는 $F(i)$와 $F(\gamma)$입니다. (2)대로 합치면 근호가 $i$, $\gamma$인 길이 $2$인 탑이고 꼭대기는 $F(i, \gamma) = F(i)(\gamma)$입니다.

둘째 단계의 차수를 봅니다. $\gamma \in F(i)$라면 $\iota(\sqrt{2}) = -i\gamma \in F(i)$입니다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (ii)에 의해 $F(i)$의 원소는 $F$의 원소 $c_0$, $c_1$으로 $c_0 + c_1 i$의 꼴이고, $c_0 = \iota(a)$, $c_1 = \iota(b)$인 유리수 $a$, $b$가 있으므로 $\iota(\sqrt{2}) = a + bi$입니다. 허수부를 비교하면 $b = 0$이고 실수부를 비교하면 $\sqrt{2} = a$가 되어 [[square-root-exists|제곱근의 존재]]의 (3)($\sqrt{2}$는 무리수)에 어긋납니다. 따라서 $\gamma \notin F(i)$이고, 첫째 단계도 $i \notin F$(허수부가 $1$)이므로 [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (2)에 의해 꼭대기의 차수는 $4$입니다. 두 탑의 꼭대기는 차수가 $2$이므로, 합친 탑의 꼭대기는 그 어느 것보다도 큽니다.
:::

:::counterexample[한 탑의 꼭대기는 제곱근에 닫혀 있지 않을 수 있다]
(3)의 (ii)는 $S$ 전체에 대한 진술이고, 한 탑의 꼭대기에 대해서는 성립하지 않을 수 있습니다. $F = \iota(\mathbb{Q})$의 길이 $0$인 탑의 꼭대기는 $F$ 자신이고 $\iota(2) \in F$이지만, $\iota(\sqrt{2})^2 = \iota(2)$인 $\iota(\sqrt{2})$는 $\sqrt{2}$가 무리수이므로 $F$에 들지 않습니다. 제곱근을 하나 붙이려면 탑을 한 단계 늘려야 하고, (3)의 (ii)의 증명이 바로 그렇게 합니다.
:::

## 확인 질문

:::check[(3)의 $S$에 대하여 $\iota(\sqrt{2}) + i \in S$인가?]
그렇습니다. $\iota(\sqrt{2})^2 = \iota(2) \in F$이고 $i^2 = -1 \in F$이며 $F \subseteq S$이므로, (3)의 (ii)에 의해 $\iota(\sqrt{2}) \in S$이고 $i \in S$입니다. (3)의 (i)에 의해 $S$는 부분체이므로 합도 $S$에 듭니다.
:::

:::check[(2)에서 둘째 탑의 근호 $\gamma_j$를 새 탑에서 붙일 때 단계의 차수는 늘 $2$인가?]
아닙니다. 새 탑의 앞 체 $H_{j-1}$은 둘째 탑의 앞 체 $G_{j-1}$보다 클 수 있어 $\gamma_j$가 이미 $H_{j-1}$에 있을 수 있습니다. 예컨대 두 탑이 같으면 새 탑의 뒤쪽 $s$개 단계의 차수는 모두 $1$입니다. 이차 탑의 정의는 차수가 $1$인 단계를 막지 않으므로([[quadratic-tower|이차 탑]]의 (2)) 그래도 이차 탑입니다.
:::
