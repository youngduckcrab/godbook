---
title: 타입의 예
title_en: Examples of types
aliases: [대수적으로 닫힌 체의 1-타입, 실폐체의 1-타입, 조밀 순서의 타입, 라도 그래프의 타입, 타입이 비가산 개인 이론, types in algebraically closed fields, types in real closed fields, theories with uncountably many types]
kind: theorem
field: logic-foundations
msc: ["03C15", "03C60", "03C64"]
level: undergrad
summary: 다섯 이론의 타입을 구한다. 끝점 없는 조밀 순서와 라도 그래프의 타입은 열의 순서와 인접 관계로 정해진다. 표수를 정한 대수적으로 닫힌 체의 1-타입은 모닉 기약 다항식마다 하나와 초월적인 원소의 타입 하나이고, 초월적인 것만 고립되지 않는다. 실폐체와 산술의 이론은 1-타입이 비가산 개이다. 실수의 타입이 고립되는 것은 그 실수가 대수적 수일 때뿐이다.
requires: [first-order-language, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, type-of-a-tuple, isolated-type, atomic-model, countably-categorical-theory, finite-set, countably-infinite-set, dense-linear-order-without-endpoints, extension-axioms-for-graphs, algebraically-closed-field, quantifier-elimination-for-real-closed-fields, orders-and-graphs-as-structures, fields-as-structures, prime-number, rational-numbers-field, order-of-a-finite-field, smallest-subfield-of-characteristic-zero, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, irreducible-polynomial, real-closed-field, equivalence-relation, algebraic-number, nonstandard-model-of-arithmetic, subset-of-finite-set, uniqueness-of-the-rado-graph, rado-graph, equivalence-class, graph, completeness-of-acf-and-lefschetz-principle, separating-one-indeterminate, characteristic-of-a-ring, quantifier-elimination, factor-theorem-for-polynomials, algebraic-numbers-are-countable, operations-on-countable-sets, ryll-nardzewski-theorem, number-of-functions, transcendence-of-e, ordered-field, rationals-are-dense, reals-and-power-set-of-naturals, definable-set, decidability-and-definable-sets-over-the-reals, finite-product, euclids-lemma, infinitely-many-primes, power-set-of-n-is-not-countably-infinite]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장, Integral domains 절, Definition def_id_trans_alg, Proposition prop_di_tipi_princ_comp, algebraic.tex:429–437, 483–494; Algebraically closed fields 절, Corollary corol_acf_completa, algebraic.tex:668–675; Ordered algebraic structures 장, Real closed fields 절, 초월적인 원소와 타입의 명제, oalgebraic.tex:242–258"
    checked: original
    note: "출처는 매개변수의 집합 A 위에서 원자 논리식의 타입이 자명한 원소를 초월적이라 하고, 그렇지 않은 원소의 원자 논리식과 그 부정의 타입은 원자 논리식 하나가 끌어낸다고 진술한다. (4)의 (i)과 (iii)의 앞부분은 A가 공집합이고 구조가 대수적으로 닫힌 체일 때를 모든 논리식의 타입으로 적은 것이다. 출처는 차수가 가장 작은 논리식을 잡고 이 항목은 최소다항식을 쓴다. 표수를 정한 이론이 모든 문장을 가른다는 것은 Corollary corol_acf_completa 에 있다. 실폐체 절의 명제는 순서가 있는 정역의 원소가 초월적이거나, 그 타입을 원자 논리식 하나가 끌어낸다고 진술한다. (5)의 (iv)에서 대수적 수의 타입이 고립된다는 방향이 여기에 해당하고, 이 항목은 원소 하나인 집합이 정의가능하다는 것을 쓴다."
  - ref: zambella-creche-model-theory
    loc: "Countable models 장, Small theories 절, 정의와 Lemma lem_bin_tree, countable.tex:404–413, 518–526, 567–587; Saturation and homogeneity 장, Saturated structures 절, saturation.tex:113–124"
    checked: original
    note: "출처는 유한한 길이의 변수마다 타입의 집합이 가산인 이론을 small 이라 부른다. (7)은 small 이 아닌 이론에서 타입을 모두 실현하는 가산 모형이 없다는 쪽이다. 567–587행의 명제는 small 인 것과 가산인 포화 모형이 있는 것이 같다고 진술한다. 타입이 비가산 개라는 것과 논리식의 이진 나무가 있다는 것이 같다는 것이 Lemma lem_bin_tree 이고, (6)의 증명에서 소수마다 나누어떨어지는지를 정하는 논리식들이 그런 나무를 준다. 포화된 구조의 예로 드는 이론은 조밀 순서, 라도 그래프, 초월차수가 무한한 대수적으로 닫힌 체 등이다."
  - ref: zambella-creche-model-theory
    loc: "Strongly minimal theories 장, Algebraic and definable elements 절, geometry.tex:16–41"
    checked: original
    note: "출처는 해가 유한 개인 논리식과 타입을 algebraic 이라 부르고, 타입의 해가 n개 이하인 것과, 그 타입의 논리식 몇 개의 연언으로서 해가 n개 이하인 것이 있는 것이 같다고 진술한다. (3)은 논리식 쪽에서 출발해 그것을 원소로 갖는 타입의 개수와 고립을 말한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-24
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $n$-논리식은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. $n$-타입, $\operatorname{Tp}_n(T)$, $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$, 실현과 생략은 [[type-of-a-tuple|타입]]의 것이고, 고립은 [[isolated-type|고립된 타입]], 원자 모형은 [[atomic-model|원자 모형]], 가산 범주적은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 것이다. 유한집합과 "원소를 $N$개 갖는다"는 [[finite-set|유한집합]]의 것이고, 가산과 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

이론은 차례로 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 $T_{\mathrm{dlo}}$, [[extension-axioms-for-graphs|그래프의 확장 공리]]의 $T_{\mathrm{rg}}$, [[algebraically-closed-field|대수적으로 닫힌 체]]의 $T_{\mathrm{acf}}$, [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 $T_{\mathrm{rcf}}$이고, $\mathfrak{N}$은 L-구조의 산술의 표준 모형이다. $\dot{<}$와 $\tilde{R}$, 그래프에서 인접한다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, $\mathrm{Ch}_p$는 [[fields-as-structures|체를 구조로 보기]]의 것이다. 체 위의 다항식환의 부정원은 $Y$로 쓴다. 이 항목에서 타입은 $\tau$로 쓰고, $\{1, \dots, n\}$의 원소의 순서쌍은 $(i, j)$로 쓴다.

**체에 관한 약속.** $p$가 [[prime-number|소수]]이면 $K$를 체 $\mathbb{Z}_p$, $p = 0$이면 $K$를 [[rational-numbers-field|유리수체]] $\mathbb{Q}$라 하고 $T^{(p)} = T_{\mathrm{acf}} \cup \mathrm{Ch}_p$로 쓴다. $F$가 표수 $p$인 체이면 $1$을 $1$로 보내는 환 준동형 $\eta_F : K \to F$가 정확히 하나 있고 단사이다([[order-of-a-finite-field|유한체의 원소 개수]]의 (2)의 (i), [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 (2)). $b \in F$와 $f \in K[Y]$에 대하여 $f$의 계수를 $\eta_F$로 옮긴 다항식에 $b$를 대입한 값을 $f^{\eta_F}(b)$로 쓴다([[evaluation-homomorphism|대입 준동형]]). $f^{\eta_F}(b) = 0$일 때 $b$를 $F$ 안의 $f$의 근이라 한다. 대수적, 초월적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 기약은 [[irreducible-polynomial|기약 다항식]]의 것이다.

**절단.** $R$이 [[real-closed-field|실폐체]]이고 $b \in R$일 때, $\eta_R : \mathbb{Q} \to R$로 $C_R(b) = \{q \in \mathbb{Q} : \eta_R(q) < b\}$로 둔다.

다음이 성립한다.

1. (끝점 없는 조밀 순서) $n \ge 0$이라 하자. $\tau \in \operatorname{Tp}_n(T_{\mathrm{dlo}})$에 $\{(i, j) : (x_i \mathrel{\dot{<}} x_j) \in \tau\}$를 대응시키는 함수는 단사이다. 그 상은, 어떤 함수 $w : \{1, \dots, n\} \to \mathbb{Z}$에 대하여 $\{(i, j) : w(i) < w(j)\}$인 집합 전체이다.
2. (라도 그래프) $n \ge 0$이라 하자. $\tau \in \operatorname{Tp}_n(T_{\mathrm{rg}})$에 두 집합
   $$
   \begin{aligned}
   Q_\tau &= \{(i, j) : (x_i \doteq x_j) \in \tau\}, \\
   R_\tau &= \{(i, j) : (x_i \mathrel{\tilde{R}} x_j) \in \tau\}
   \end{aligned}
   $$
   의 쌍을 대응시키는 함수는 단사이다. 그 상은 다음을 만족하는 쌍 $(Q, R)$ 전체이다: $Q$는 $\{1, \dots, n\}$ 위의 [[equivalence-relation|동치관계]]이다. $(i, j) \in R$이면 $(j, i) \in R$이고 $(i, j) \notin Q$이다. $(i, j) \in Q$이고 $(j, k) \in R$이면 $(i, k) \in R$이다.
3. (해가 유한 개인 논리식) $T$가 모든 문장을 가르는 이론이고 $\mathfrak{M}$이 $T$의 모형, $A$가 $n$-논리식, $N \ge 0$이 정수라 하자. $\mathfrak{M}$의 정의역의 원소의 길이 $n$인 열 가운데 $A$를 만족시키는 것이 $N$개 이하이면, $A$를 원소로 갖는 $T$의 $n$-타입은 $N$개 이하이고 모두 $T$에서 고립된다.
4. (대수적으로 닫힌 체) $p$가 소수이거나 $0$이라 하자.
   - (i) $F$, $F'$이 표수가 $p$인 대수적으로 닫힌 체이고 $b \in F$, $b' \in F'$이라 하자. $b$가 $\eta_F(K)$ 위에서 대수적이면 $b$를 근으로 갖는 모닉 기약 다항식 $g \in K[Y]$가 정확히 하나 있고, 초월적이면 그런 $g$는 없다. $\operatorname{tp}_F(\langle b \rangle) = \operatorname{tp}_{F'}(\langle b' \rangle)$인 것은 정확히, $b$와 $b'$이 둘 다 초월적이거나 $K[Y]$의 같은 모닉 기약 다항식의 근일 때이다.
   - (ii) 모닉 기약 다항식 $g \in K[Y]$마다 $g$의 근의 타입 $\tau_g$가 있고, 초월적인 원소의 타입 $\tau_{\mathrm{tr}}$가 있다. $\operatorname{Tp}_1(T^{(p)})$는 $\tau_g$들과 $\tau_{\mathrm{tr}}$로 이루어지고, 이들은 서로 다르다. $\operatorname{Tp}_1(T^{(p)})$는 가산 무한이다.
   - (iii) $\tau_g$는 모두 $T^{(p)}$에서 고립되고 $\tau_{\mathrm{tr}}$는 고립되지 않는다. $T^{(p)}$는 가산 범주적이 아니다.
   - (iv) $T^{(p)}$의 모형 $F$가 원자 모형인 것은 정확히 $F$의 모든 원소가 $\eta_F(K)$ 위에서 대수적일 때이고, 또 정확히 $F$가 $\tau_{\mathrm{tr}}$를 생략할 때이다. 특히 대수적 수 전체의 체 $\mathbb{A}$는 원자 모형이고 $\mathbb{C}$는 아니다.
5. (실폐체)
   - (i) 실폐체 $R$, $R'$의 원소 $b$, $b'$의 타입이 같으면 $C_R(b) = C_{R'}(b')$이다. 그래서 $\tau \in \operatorname{Tp}_1(T_{\mathrm{rcf}})$에 $\tau$를 실현하는 원소의 절단 $C_\tau$가 하나로 정해진다.
   - (ii) $\tau$에 $C_\tau$를 대응시키는 함수의 상은, "$q \in C$이고 $q' < q$이면 $q' \in C$"인 $C \subseteq \mathbb{Q}$ 전체이다($\emptyset$과 $\mathbb{Q}$도 든다). 이 함수는 단사가 아니다.
   - (iii) $r$, $s$가 서로 다른 실수이면 $\operatorname{tp}_{\mathbb{R}}(\langle r \rangle) \ne \operatorname{tp}_{\mathbb{R}}(\langle s \rangle)$이다. $\operatorname{Tp}_1(T_{\mathrm{rcf}})$는 비가산이고, $T_{\mathrm{rcf}}$는 가산 범주적이 아니다.
   - (iv) 실수 $r$에 대하여 $\operatorname{tp}_{\mathbb{R}}(\langle r \rangle)$이 $T_{\mathrm{rcf}}$에서 고립되는 것은 정확히 $r$이 [[algebraic-number|대수적 수]]일 때이다. 실수인 대수적 수 전체의 체는 원자 모형이고 $\mathbb{R}$은 아니다.
6. (산술의 표준 모형) $\Pi$를 소수 전체의 집합이라 하고, $q \in \Pi$에 대하여 $1$-논리식 $\exists x_2\, x_1 \doteq \underline{q} \mathbin{\dot{\times}} x_2$를 $D_q$로 쓰자($\underline{q}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항이다). $\tau \in \operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$에 $\{q \in \Pi : D_q \in \tau\}$를 대응시키는 함수는 $\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$에서 $\mathscr{P}(\Pi)$로의 전사이다. 따라서 $\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$은 비가산이다.
7. (가산 모형이 놓치는 타입) $T$가 이론이고 $n \ge 0$이며 $\operatorname{Tp}_n(T)$가 가산이 아니면, 정의역이 가산인 $T$의 모형마다 그 모형이 생략하는 $T$의 $n$-타입이 있다. $T_{\mathrm{rcf}}$와 $\operatorname{Th}(\mathfrak{N})$에서는 $n = 1$일 때 그러하다.
:::

:::english
We write types as $\tau$. If $p$ is a prime let $K = \mathbb{Z}_p$; if $p = 0$ let $K = \mathbb{Q}$. Put $T^{(p)} = T_{\mathrm{acf}} \cup \mathrm{Ch}_p$. For a field $F$ of characteristic $p$ let $\eta_F : K \to F$ be the unique ring homomorphism with $\eta_F(1) = 1$; it is injective. For $f \in K[Y]$ and $b \in F$, $b$ is a root of $f$ in $F$ if $f^{\eta_F}(b) = 0$. For a real closed field $R$ and $b \in R$ let $C_R(b) = \{q \in \mathbb{Q} : \eta_R(q) < b\}$, the **cut** of $b$.

The following hold.

1. (Dense linear orders without endpoints) Let $n \ge 0$. The function sending $\tau \in \operatorname{Tp}_n(T_{\mathrm{dlo}})$ to $\{(i, j) : (x_i \mathrel{\dot{<}} x_j) \in \tau\}$ is injective. Its image consists of the sets $\{(i, j) : w(i) < w(j)\}$ for functions $w : \{1, \dots, n\} \to \mathbb{Z}$.
2. (The Rado graph) Let $n \ge 0$. The function sending $\tau \in \operatorname{Tp}_n(T_{\mathrm{rg}})$ to the pair of $Q_\tau = \{(i, j) : (x_i \doteq x_j) \in \tau\}$ and $R_\tau = \{(i, j) : (x_i \mathrel{\tilde{R}} x_j) \in \tau\}$ is injective. Its image consists of the pairs $(Q, R)$ such that $Q$ is an equivalence relation on $\{1, \dots, n\}$; $(i, j) \in R$ implies $(j, i) \in R$ and $(i, j) \notin Q$; and $(i, j) \in Q$, $(j, k) \in R$ imply $(i, k) \in R$.
3. (Formulas with finitely many solutions) Let $T$ decide every sentence, let $\mathfrak{M}$ be a model of $T$, $A$ an $n$-formula and $N \ge 0$ an integer. If at most $N$ sequences of length $n$ in the domain of $\mathfrak{M}$ satisfy $A$, then at most $N$ $n$-types of $T$ contain $A$, and all of them are isolated in $T$.
4. (Algebraically closed fields) Let $p$ be a prime or $0$.
   - (i) Let $F$, $F'$ be algebraically closed fields of characteristic $p$, $b \in F$ and $b' \in F'$. If $b$ is algebraic over $\eta_F(K)$, then exactly one monic irreducible $g \in K[Y]$ has $b$ as a root; if $b$ is transcendental, there is no such $g$. We have $\operatorname{tp}_F(\langle b \rangle) = \operatorname{tp}_{F'}(\langle b' \rangle)$ if and only if $b$ and $b'$ are both transcendental or are roots of the same monic irreducible polynomial in $K[Y]$.
   - (ii) For every monic irreducible $g \in K[Y]$ there is the type $\tau_g$ of the roots of $g$, and there is the type $\tau_{\mathrm{tr}}$ of transcendental elements. $\operatorname{Tp}_1(T^{(p)})$ consists of the $\tau_g$ and $\tau_{\mathrm{tr}}$, which are pairwise distinct. $\operatorname{Tp}_1(T^{(p)})$ is countably infinite.
   - (iii) Every $\tau_g$ is isolated in $T^{(p)}$ and $\tau_{\mathrm{tr}}$ is not. $T^{(p)}$ is not countably categorical.
   - (iv) A model $F$ of $T^{(p)}$ is an atomic model if and only if every element of $F$ is algebraic over $\eta_F(K)$, and if and only if $F$ omits $\tau_{\mathrm{tr}}$. In particular the field $\mathbb{A}$ of all algebraic numbers is an atomic model and $\mathbb{C}$ is not.
5. (Real closed fields)
   - (i) If elements $b$, $b'$ of real closed fields $R$, $R'$ have the same type, then $C_R(b) = C_{R'}(b')$. So every $\tau \in \operatorname{Tp}_1(T_{\mathrm{rcf}})$ determines the cut $C_\tau$ of the elements realizing $\tau$.
   - (ii) The image of the function sending $\tau$ to $C_\tau$ consists of all $C \subseteq \mathbb{Q}$ such that $q \in C$ and $q' < q$ imply $q' \in C$ (including $\emptyset$ and $\mathbb{Q}$). This function is not injective.
   - (iii) If $r$, $s$ are distinct real numbers, then $\operatorname{tp}_{\mathbb{R}}(\langle r \rangle) \ne \operatorname{tp}_{\mathbb{R}}(\langle s \rangle)$. $\operatorname{Tp}_1(T_{\mathrm{rcf}})$ is uncountable, and $T_{\mathrm{rcf}}$ is not countably categorical.
   - (iv) For a real number $r$, $\operatorname{tp}_{\mathbb{R}}(\langle r \rangle)$ is isolated in $T_{\mathrm{rcf}}$ if and only if $r$ is an algebraic number. The field of all real algebraic numbers is an atomic model and $\mathbb{R}$ is not.
6. (The standard model of arithmetic) Let $\Pi$ be the set of all primes and, for $q \in \Pi$, let $D_q$ be the $1$-formula $\exists x_2\, x_1 \doteq \underline{q} \mathbin{\dot{\times}} x_2$. The function sending $\tau \in \operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$ to $\{q \in \Pi : D_q \in \tau\}$ is a surjection from $\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$ onto $\mathscr{P}(\Pi)$. Hence $\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$ is uncountable.
7. (Types missed by countable models) Let $T$ be a theory and $n \ge 0$. If $\operatorname{Tp}_n(T)$ is not countable, then every model of $T$ with countable domain omits some $n$-type of $T$. This applies to $T_{\mathrm{rcf}}$ and $\operatorname{Th}(\mathfrak{N})$ with $n = 1$.
:::

## 직관

타입은 논리식의 무한한 목록이라 그대로 적을 수 없습니다. 그래서 타입을 구한다는 것은, 목록 전체를 정하는 작은 자료를 찾는 일입니다. 양화사를 제거하는 이론에서는 원자 논리식의 참과 거짓이 그 자료입니다. 순서에서는 어느 것이 앞에 있는지이고, 그래프에서는 어느 둘이 같고 어느 둘이 인접하는지입니다. (1)과 (2)는 여기에 더해 어떤 자료가 실제로 나타나는지까지 적습니다.

대수적으로 닫힌 체에서 원소 하나에 대해 원자 논리식으로 말할 수 있는 것은 "이 정수 계수 다항식의 근이다"뿐입니다. 그래서 대수적인 원소는 최소다항식만으로, 초월적인 원소는 아무 다항식의 근도 아니라는 것만으로 타입이 정해집니다. 최소다항식의 근이라는 말은 논리식 하나이지만, 아무 다항식의 근도 아니라는 말은 다항식마다 하나씩 무한히 많은 논리식입니다. (4)의 (iii)은 이 차이가 줄일 수 없는 것임을 말합니다.

실폐체에서는 순서가 더해져 원소를 유리수와 견줄 수 있습니다. 서로 다른 두 실수 사이에는 유리수가 있으므로 실수는 모두 타입이 다릅니다. 논리식은 가산 개뿐인데 타입은 비가산 개입니다. 타입은 논리식 하나가 아니라 논리식의 집합이므로 이런 일이 있을 수 있습니다. (6)은 같은 일을 산술에서 봅니다. 소수마다 그 소수로 나누어떨어지게 할지를 따로 정할 수 있습니다.

(3)은 (4)와 (5)에서 고립된 타입을 찾을 때 쓰는 도구입니다. 어떤 논리식의 해가 한 모형에 유한 개뿐이면, 타입이 다른 해들을 서로 가르는 데에는 논리식 몇 개로 충분합니다. $T$가 모든 문장을 가르므로 그 모형에서 본 것이 이론 전체의 사실이 됩니다.

## 증명

:::idea
(1), (2), (4), (5)에서는 원자 논리식이 타입을 정한다는 것을 쓴다. 실현되는 자료가 무엇인지는 모형 하나 안에서 원소를 찾거나, 유한 부분만 찾고 콤팩트성에 맡긴다. 고립되지 않는다는 것은 그 타입을 생략하는 모형을 들어 보인다. 비가산은 실수나 소수의 집합의 멱집합과 견주어 얻는다.
:::

:::hint
(4)에서 $b$를 근으로 갖는 $K[Y]$의 다항식 전체를 생각한다. 이것은 정수 계수 다항식 가운데 $b$를 근으로 갖는 것만 알아도 정해지는가?
:::

:::hint
모든 원소가 대수적인 모형에는 초월적인 원소의 타입을 실현하는 원소가 없다. 고립된 타입은 모든 모형이 실현한다는 것과 견주어 본다.
:::

:::hint
(6)에서 소수의 집합 $S$가 주어지면 논리식 $D_q$($q \in S$)와 $\neg D_q$($q \notin S$)를 모은다. 그 가운데 유한 개는 $\mathfrak{N}$의 어떤 수가 만족시키는가?
:::

:::proof
타입의 (2)의 (iii)에 의해, 이론 $T$의 $n$-타입 $\tau$를 실현하는 열의 타입은 $\tau$이다. 이것을 말없이 쓴다.

**(1)** $\mathfrak{M}$이 $T_{\mathrm{dlo}}$의 모형이고 $\prec$가 그 순서의 엄격한 부분이며 $\vec{a}$가 정의역의 원소의 길이 $n$인 열이라 하자. $\vec{a}$의 타입에 대응하는 집합은 $\{(i, j) : a_i \prec a_j\}$이다. 두 열에서 이 집합이 같으면 끝점 없는 조밀 순서의 (5)의 (ii)에 의해 타입이 같다. 그래서 함수는 단사이다.

$w(i)$를 집합 $\{c : c \in \{a_1, \dots, a_n\},\ c \prec a_i\}$의 원소의 개수라 하자. $a_i \prec a_j$이면 $i$에 대한 집합은 $j$에 대한 집합에 포함되고 뒤의 것만 $a_i$를 원소로 가지므로 $w(i) < w(j)$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). $a_i \prec a_j$가 아니면 $a_j = a_i$이거나 $a_j \prec a_i$이므로 $w(j) \le w(i)$이다. 그래서 상의 원소는 진술의 꼴이다. 거꾸로 $w$가 주어지면 $T_{\mathrm{dlo}}$의 모형 $(\mathbb{Q}, \le)$(그 항목의 (6)의 (i))에서 열 $\langle w(1), \dots, w(n) \rangle$의 타입에 대응하는 집합이 $\{(i, j) : w(i) < w(j)\}$이다.

**(2)** $T_{\mathrm{rg}}$의 모형에서 $\vec{a}$의 타입에 대응하는 쌍은 $Q = \{(i, j) : a_i = a_j\}$와 $R = \{(i, j) : a_i \text{와 } a_j \text{가 인접한다}\}$이다. $L_{\mathrm{gr}}$에는 항 기호가 없으므로 원자 논리식인 $n$-논리식은 $\bot$과 $x_i \doteq x_j$, $x_i \mathrel{\tilde{R}} x_j$ ($1 \le i, j \le n$)뿐이다. 그래서 두 열에서 $Q$와 $R$이 같으면 같은 원자 $n$-논리식을 만족시키고, [[uniqueness-of-the-rado-graph|라도 그래프의 유일성과 균질성]]의 (2)의 (ii)에 의해 타입이 같다. 함수는 단사이다.

인접하는 관계는 대칭이고 자기 자신과 인접하는 꼭짓점은 없으므로 $(Q, R)$은 진술의 조건을 만족한다. 거꾸로 $(Q, R)$이 조건을 만족한다고 하자. $n = 0$이면 $Q = R = \emptyset$이고 $T_{\mathrm{rg}}$가 만족가능하므로([[rado-graph|라도 그래프]]의 (5)) 타입의 (3)에 의해 $0$-타입이 있으며 그 쌍이 $(\emptyset, \emptyset)$이다. $n \ge 1$이라 하자. $V$를 $Q$의 [[equivalence-class|동치류]] 전체의 집합이라 하고 $E = \{\{[i], [j]\} : (i, j) \in R\}$로 두자. $V$는 공집합이 아닌 유한집합이고, $(i, j) \in R$이면 $(i, j) \notin Q$이므로 $[i] \ne [j]$이다. 그래서 $(V, E)$는 [[graph|그래프]]이다.

$\{[i], [j]\} \in E$인 것은 정확히 $(i, j) \in R$일 때이다. 실제로 $\{[i], [j]\} = \{[k], [l]\}$이고 $(k, l) \in R$이라 하자. $R$이 대칭이므로 필요하면 $k$와 $l$을 바꾸어 $[i] = [k]$, $[j] = [l]$이라 해도 된다. $(i, k) \in Q$이고 $(k, l) \in R$이므로 $(i, l) \in R$이고, $(l, i) \in R$이다. $(j, l) \in Q$이므로 $(j, i) \in R$이고 $(i, j) \in R$이다.

라도 그래프의 유일성과 균질성의 (5)에 의해 그래프 $(V, E)$에서 라도 그래프의 어떤 유도 부분그래프로의 동형사상 $h$가 있다. $a_i = h([i])$로 두면 $a_i = a_j$인 것은 정확히 $(i, j) \in Q$일 때이고, $a_i$와 $a_j$가 인접하는 것은 정확히 $(i, j) \in R$일 때이다. 라도 그래프는 $T_{\mathrm{rg}}$의 모형이므로 $\vec{a}$의 타입에 대응하는 쌍이 $(Q, R)$이다.

**(3)** $A$를 원소로 갖는 서로 다른 $n$-타입 $\tau_1, \dots, \tau_{N+1}$이 있다고 하자. $1 \le i \le N + 1$마다 타입의 (4)에 의해 $C_i \in \tau_i$이고 $i$가 아닌 모든 $j$에서 $\neg C_i \in \tau_j$인 $n$-논리식 $C_i$가 있다($N = 0$이면 $C_1 = \top$으로 둔다). 유한집합 $\{A, C_i\}$는 $\tau_i$의 부분집합이어서 $T$에서 실현가능하고, 여기에 $i$가 아닌 $j$의 $\neg C_j$를 모두 더한 것도 그러하다. $T$가 모든 문장을 가르므로 타입의 (8)의 (ii)에 의해 $\mathfrak{M}$에서 이 집합을 실현하는 열 $\vec{a}_i$가 있다. $i \ne j$이면 $\vec{a}_i$는 $C_i$를 만족시키고 $\vec{a}_j$는 만족시키지 않으므로 $\vec{a}_i \ne \vec{a}_j$이다. 그래서 $A$를 만족시키는 열이 $N + 1$개 이상이 되어 가정에 어긋난다.

$\tau$가 $A$를 원소로 갖는 $n$-타입이고 $\sigma_1, \dots, \sigma_k$가 $A$를 원소로 갖는 나머지 $n$-타입이라 하자. $k = 0$이면 $A$를 원소로 갖는 $n$-타입은 $\tau$뿐이다. $k \ge 1$이면 타입의 (4)에 의해 $C \in \tau$이고 모든 $i$에서 $\neg C \in \sigma_i$인 $C$가 있고, $A \land C$를 원소로 갖는 $n$-타입은 $\tau$뿐이다. 두 경우 모두 고립된 타입의 (1)에 의해 $\tau$는 고립된다.

**(4)** [[completeness-of-acf-and-lefschetz-principle|레프셰츠 원리]]의 (1)에 의해 $T^{(p)}$는 만족가능하고 양화사를 제거하며 모든 문장을 가른다. 대수적으로 닫힌 체의 (7)의 (i)에 의해 그 모형은 정확히 표수가 $p$인 대수적으로 닫힌 체이다.

*정수 계수 다항식.* $\mathbb{Z}[Y]$와 $\mathbb{Z}[X_1]$을 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 환 동형사상으로 옮긴다. $h \in \mathbb{Z}[Y]$에 대응하는 원자 논리식을 $[h = 0]$으로 쓰고, $1$을 $1$로 보내는 환 준동형 $\lambda_K : \mathbb{Z} \to K$로 계수를 옮긴 다항식을 $\overline{h} = h^{\lambda_K} \in K[Y]$로 쓴다. $\eta_F \circ \lambda_K$는 $\lambda_F$이므로([[characteristic-of-a-ring|환의 표수]]에서처럼 둘 다 정수 $k$를 $k \cdot 1$로 보낸다) 대입 준동형의 (4)에 의해, $F \models [h = 0][b]$인 것은 정확히 $\overline{h}^{\eta_F}(b) = 0$일 때이다. 체를 구조로 보기의 (4)에 의해 원자 논리식인 $1$-논리식은 모두 표수 $p$인 체에서 이런 $[h = 0]$과 같은 원소가 만족시킨다. 또 다음이 성립한다.

(가) $0$이 아닌 $f \in K[Y]$마다 $\overline{h} = cf$인 $h \in \mathbb{Z}[Y]$와 $0$이 아닌 $c \in K$가 있다. $K = \mathbb{Q}$이면 유리수체의 (3)의 공분모를 $c$로 잡고, $K = \mathbb{Z}_p$이면 계수마다 대표를 잡고 $c = 1$로 둔다(대입 준동형의 (10)).

*(i).* $Z(b) = \{f \in K[Y] : f^{\eta_F}(b) = 0\}$으로 두자. $\eta_F$는 $K$에서 $F$의 부분체 $\eta_F(K)$로의 환 동형사상이므로 계수를 옮기는 함수 $K[Y] \to \eta_F(K)[Y]$도 환 동형사상이고, 차수와 모닉인 것, 기약인 것을 지킨다(대입 준동형의 (3)). $b$가 초월적이면 $Z(b) = \{0\}$이다. $b$가 대수적이면 최소다항식은 어떤 모닉 기약 $g \in K[Y]$의 $g^{\eta_F}$이고, 대수적 원소와 최소다항식의 (4)에 의해 $Z(b)$는 $K[Y]$에서 $g$의 배수 전체이며, (5)에 의해 $b$를 근으로 갖는 $K[Y]$의 모닉 기약 다항식은 $g$뿐이다. 따라서 $b$와 $b'$이 둘 다 초월적이거나 같은 모닉 기약 다항식의 근인 것은 정확히 $Z(b) = Z(b')$일 때이다.

$Z(b) = Z(b')$이면 위에서 본 것에 의해 $b$와 $b'$은 같은 원자 논리식을 만족시키고, $T^{(p)}$가 양화사를 제거하므로 [[quantifier-elimination|양화사 제거]]의 (4)에 의해 타입이 같다. 거꾸로 타입이 같다고 하고 $0$이 아닌 $f \in K[Y]$에 (가)의 $h$와 $c$를 잡자. $f \in Z(b)$인 것은 정확히 $\overline{h} \in Z(b)$일 때, 곧 $[h = 0]$이 $b$의 타입의 원소일 때이고, $b'$에서도 같다. 그래서 $Z(b) = Z(b')$이다.

*(ii).* $T^{(p)}$의 모형 $F$에서 $g^{\eta_F}$는 차수가 $1$ 이상이므로 근을 갖고, (i)에 의해 그 타입 $\tau_g$는 모형과 근에 상관없이 하나로 정해진다. 다음으로
$$
\begin{aligned}
\Phi = \{\neg [h = 0] :\ &h \in \mathbb{Z}[Y], \\
&\overline{h} \ne 0\}
\end{aligned}
$$
으로 두자. $\Phi$의 유한 개의 원소를 정하는 다항식이 $h_1, \dots, h_k$이면, 모형 $F$에서 $\overline{h_i}^{\eta_F}$는 $0$이 아니므로 근이 유한 개이고([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)) $F$는 무한집합이므로(대수적으로 닫힌 체의 (4)) 어느 것의 근도 아닌 원소가 있다. 타입의 (1)에 의해 $\Phi$는 $T^{(p)}$에서 실현가능하다. $\Phi$를 실현하는 원소 $b$에서는 (가)에 의해 $Z(b) = \{0\}$이므로 $b$는 초월적이다. 초월적인 원소의 타입은 (i)에 의해 하나이고 이것이 $\tau_{\mathrm{tr}}$이다. (i)에 의해 $1$-타입은 이것들뿐이고 서로 다르다.

$T^{(p)}$의 모형 $E$로서 가산 무한이고 모든 원소가 $\eta_E(K)$ 위에서 대수적인 것이 있다. $p$가 소수이면 대수적으로 닫힌 체의 (7)의 (ii)의 $E$를 잡는다. 이때 $\eta_E$는 포함 함수이고, 표수는 부분체 $\mathbb{Z}_p$와 같다(환의 표수의 (5)). $p = 0$이면 $E = \mathbb{A}$로 둔다. $\mathbb{A}$는 대수적으로 닫혀 있고(대수적으로 닫힌 체의 (3)의 (i)) 가산 무한이다([[algebraic-numbers-are-countable|대수적 수 전체는 가산 무한 집합이다]]의 (2)). $\eta_{\mathbb{A}}(q) = \iota(q)$이므로 모든 원소가 $\eta_{\mathbb{A}}(\mathbb{Q})$ 위에서 대수적이다. $E$는 모든 $\tau_g$를 실현하고 $\tau_{\mathrm{tr}}$를 생략하므로, $E$의 원소에 그 타입을 대응시키는 함수의 상은 $\tau_g$ 전체이다. 그래서 $\operatorname{Tp}_1(T^{(p)})$는 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i), (5)). 무한집합이라는 것은 (iii)에서 $\tau_{\mathrm{tr}}$가 고립되지 않는다는 것을 보이면 고립된 타입의 (4)에서 나온다.

*(iii).* 모닉 기약 $g$에 (가)의 $h$를 잡자. $\overline{h} = cg$이다. $T^{(p)}$의 모형의 원소 $b$가 $[h = 0]$을 만족시키면 $g \in Z(b)$이므로 $b$는 $g$의 근이고 타입은 $\tau_g$이다. 그래서 $[h = 0]$을 원소로 갖는 $1$-타입은 $\tau_g$뿐이고, 고립된 타입의 (1)에 의해 $\tau_g$는 고립된다. (ii)의 $E$는 $\tau_{\mathrm{tr}}$를 생략하므로, $T^{(p)}$가 모든 문장을 가른다는 것과 고립된 타입의 (2)의 (ii)에 의해 $\tau_{\mathrm{tr}}$는 고립되지 않는다. 대수적으로 닫힌 체는 무한집합이므로 [[ryll-nardzewski-theorem|릴–나르제프스키 정리]]의 (1)에 의해 $T^{(p)}$는 가산 범주적이 아니다.

*(iv).* (i)에 의해 $F$의 모든 원소가 대수적인 것은 정확히 $F$가 $\tau_{\mathrm{tr}}$를 생략할 때이다. $F$가 원자 모형이면 원자 모형의 (1)의 (ii)에 의해 $F$의 원소의 타입은 모두 고립되므로 $F$는 $\tau_{\mathrm{tr}}$를 생략한다. 거꾸로 $F$의 모든 원소가 대수적이라 하고 $\vec{a}$가 $F$의 원소의 길이 $n$인 열이라 하자. $1 \le i \le n$마다 $a_i$를 근으로 갖는 $0$이 아닌 다항식과 (가)에서, $\overline{h_i} \ne 0$이고 $\overline{h_i}^{\eta_F}(a_i) = 0$인 $h_i \in \mathbb{Z}[Y]$를 얻는다. $x_i$가 $h_i$의 근이라고 말하는 $n$-논리식($[h_i = 0]$에 원소를 넣은 논리식의 (6)의 (ii)를 쓴 것)들의 유한 연언을 $A$라 하자. $\vec{a}$는 $A$를 만족시킨다. $F$에서 $A$를 만족시키는 열의 $i$번째 성분은 $\overline{h_i}$의 근이고 그런 근은 유한 개이므로, 그런 열은 유한 개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)). (3)에 의해 $\vec{a}$의 타입은 고립되고, 원자 모형의 (1)의 (ii)에 의해 $F$는 원자 모형이다.

$\mathbb{A}$의 원소는 모두 대수적이다. $\mathbb{C}$에는 초월수 $e$가 있다([[transcendence-of-e|e 는 초월수이다]]의 (2)).

**(5)** $T_{\mathrm{rcf}}$는 양화사를 제거하고 모든 문장을 가르며 그 모형은 정확히 실폐체이다(타르스키의 양화사 제거의 (2), (3), (4)). 실폐체 $R$의 원소 $b$와 정수 $m$, 자연수 $d$에 대하여, $\eta_R(d) > 0$이므로 $\eta_R(m/d) < b$인 것은 정확히 $d \cdot b - m \cdot 1 > 0$일 때이다([[ordered-field|순서체]]의 (1)의 (iii), (2)의 (ii)). 이것을 말하는 $1$-논리식 $[dX_1 - m > 0]$(타르스키의 양화사 제거의 (1)의 (ii))을 $G_{m,d}$로 쓰자. 곧 $b$가 $G_{m,d}$를 만족시키는 것은 정확히 $m/d \in C_R(b)$일 때이다.

*(i).* 유리수는 모두 $m/d$ 꼴이고, $m/d \in C_R(b)$인 것은 정확히 $G_{m,d}$가 $b$의 타입의 원소일 때이다.

*(ii).* 절단은 순서체의 추이성에 의해 진술의 조건을 만족한다. 거꾸로 $C$가 조건을 만족한다고 하고
$$
\begin{aligned}
\Phi_C = {}&\{G_{m,d} : m/d \in C\} \\
&\cup \{\neg G_{m,d} : m/d \notin C\}
\end{aligned}
$$
로 두자($m$은 정수, $d$는 자연수). $\Phi_C$의 유한 부분집합에 나오는 유리수 가운데 $C$에 드는 것의 집합을 $U$, 들지 않는 것의 집합을 $V$라 하자. $u \in U$, $v \in V$이면 $u < v$이다. $v \le u$이면 $v \in C$가 되기 때문이다. $V \ne \emptyset$이면 $y$를 $V$의 최소 원소로, $V = \emptyset$이고 $U \ne \emptyset$이면 $U$의 최대 원소에 $1$을 더한 수로, 둘 다 공집합이면 $0$으로 두자. 모든 $u \in U$에서 $u < y$이고 모든 $v \in V$에서 $y \le v$이므로 $\mathbb{R}$에서 $y$가 이 유한 부분집합을 실현한다. 타입의 (1)과 (3)에 의해 $\Phi_C \subseteq \tau$인 $\tau \in \operatorname{Tp}_1(T_{\mathrm{rcf}})$가 있고 $C_\tau = C$이다.

단사가 아니라는 것을 보이자. $C = \{q \in \mathbb{Q} : q < 0\}$은 $\mathbb{R}$에서 $0$의 절단이다. $\Phi_C \cup \{\neg\, x_1 \doteq \dot{0}\}$의 유한 부분집합에서 위와 같이 $U$, $V$를 잡으면 $U$의 원소는 모두 음수이고 $V$의 원소는 모두 $0$ 이상이다. $U \ne \emptyset$이면 $U$의 최대 원소의 절반이, $U = \emptyset$이면 $-1$이 $\mathbb{R}$에서 이 유한 부분집합을 실현한다. 그래서 이 집합을 포함하는 $1$-타입이 있고, 이것은 절단이 $C$이지만 $x_1 \doteq \dot{0}$을 원소로 갖는 $\operatorname{tp}_{\mathbb{R}}(\langle 0 \rangle)$과 다르다.

*(iii).* $r < s$이면 $r < q < s$인 유리수 $q$가 있고([[rationals-are-dense|유리수의 조밀성]]) $q \in C_{\mathbb{R}}(s)$, $q \notin C_{\mathbb{R}}(r)$이다. (i)에 의해 두 타입은 다르다. 곧 실수에 그 타입을 대응시키는 함수 $\mathbb{R} \to \operatorname{Tp}_1(T_{\mathrm{rcf}})$는 단사이다. $\operatorname{Tp}_1(T_{\mathrm{rcf}})$가 가산이면 가산집합의 부분집합·상·곱집합의 (2)의 (ii)에 의해 $\mathbb{R}$도 가산이 되어 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 어긋난다. 특히 $\operatorname{Tp}_1(T_{\mathrm{rcf}})$는 유한집합이 아니고 $\mathbb{R}$은 무한집합이므로, 릴–나르제프스키 정리의 (1)에 의해 $T_{\mathrm{rcf}}$는 가산 범주적이 아니다.

*(iv).* 실수인 대수적 수 전체의 체를 $R_0$이라 하자. $R_0$은 $\mathbb{R}$의 초등 부분구조이고, 실수 $r$에 대하여 $\{r\}$이 $\mathbb{R}$에서 매개변수 없이 [[definable-set|정의가능한]] 것은 정확히 $r$이 대수적 수일 때이다([[decidability-and-definable-sets-over-the-reals|실수의 1차 이론]]의 (5)).

$\vec{a}$가 $R_0$의 원소의 길이 $n$인 열이라 하자. $1 \le i \le n$마다 $\mathbb{R}$에서 $a_i$만 만족시키는 $1$-논리식이 있고, 이것을 $x_i$에 대한 말로 바꾼 것들의 유한 연언 $A$는 $\mathbb{R}$에서 $\vec{a}$만 만족시키는 $n$-논리식이다. (3)을 $N = 1$로 쓰면 $\operatorname{tp}_{\mathbb{R}}(\vec{a})$는 $T_{\mathrm{rcf}}$에서 고립된다. $n = 1$인 경우가 (iv)의 첫 문장의 한 방향이다. 또 타입의 (5)에 의해 $\operatorname{tp}_{R_0}(\vec{a}) = \operatorname{tp}_{\mathbb{R}}(\vec{a})$이므로, 원자 모형의 (1)의 (ii)에 의해 $R_0$은 원자 모형이다.

거꾸로 $\operatorname{tp}_{\mathbb{R}}(\langle r \rangle)$이 고립된다고 하자. $R_0$은 $\mathbb{R}$과 같은 문장을 참으로 하므로 $T_{\mathrm{rcf}}$의 모형이고, 고립된 타입의 (2)의 (ii)에 의해 이 타입을 실현하는 $s \in R_0$이 있다. 타입의 (5)에 의해 $\operatorname{tp}_{\mathbb{R}}(\langle s \rangle) = \operatorname{tp}_{R_0}(\langle s \rangle) = \operatorname{tp}_{\mathbb{R}}(\langle r \rangle)$이고, (iii)에 의해 $r = s$이다. 그래서 $r$은 대수적 수이다. 실수 $e$는 초월수이므로 그 타입은 고립되지 않고, 원자 모형의 (1)의 (ii)에 의해 $\mathbb{R}$은 원자 모형이 아니다.

**(6)** $a \in \mathbb{Z}_{\ge 0}$이 $\mathfrak{N}$에서 $D_q$를 만족시키는 것은 정확히 $q \mid a$일 때이다. $S \subseteq \Pi$라 하고 $\Phi_S = \{D_q : q \in S\} \cup \{\neg D_q : q \in \Pi - S\}$로 두자. $\Phi_S$의 유한 부분집합에 나오는 소수 가운데 $S$에 드는 것을 $q_1, \dots, q_k$, 들지 않는 것을 $l_1, \dots, l_m$이라 하자. $k \ge 1$이면 $a = q_1 \cdots q_k$, $k = 0$이면 $a = 1$로 둔다. 모든 $q_i$는 $a$를 나눈다([[finite-product|유한 곱]]의 (P4)). $l_j$가 $a$를 나눈다면, $1$을 나누는 소수는 없으므로 $k \ge 1$이고, [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $l_j$가 어떤 소수 $q_i$를 나누어 $l_j = q_i$가 되는데 $l_j \notin S$이므로 모순이다. 그래서 $a$는 이 유한 부분집합을 실현한다. 타입의 (8)의 (iii)과 (3)에 의해 $\Phi_S \subseteq \tau$인 $\tau \in \operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$이 있고, $\tau$에 대응하는 집합은 $S$이다. 곧 함수는 전사이다.

$\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$이 가산이라 하자. 그러면 가산집합의 부분집합·상·곱집합의 (2)의 (i)에 의해 $\mathscr{P}(\Pi)$도 가산이다. $\Pi$는 $\mathbb{N}$의 부분집합이므로 가산이고, [[infinitely-many-primes|소수는 무한히 많다]]에 의해 소수를 유한 개 늘어놓은 것이 $\Pi$ 전체일 수 없으므로 유한집합이 아니다. 그래서 전단사 $f : \mathbb{N} \to \Pi$가 있고, $X \subseteq \mathbb{N}$에 $f(X)$를 대응시키는 함수 $\mathscr{P}(\mathbb{N}) \to \mathscr{P}(\Pi)$는 단사이다. 같은 항목의 (2)의 (ii)에 의해 $\mathscr{P}(\mathbb{N})$이 가산이 된다. $\mathscr{P}(\mathbb{N})$은 [[power-set-of-n-is-not-countably-infinite|가산 무한이 아니고]], $n$에 $\{n\}$을 대응시키는 단사 $\mathbb{N} \to \mathscr{P}(\mathbb{N})$이 있어 유한집합도 아니므로 모순이다.

**(7)** $T$의 모형 $\mathfrak{M}$의 정의역 $D$가 가산이면 $D$의 원소의 길이 $n$인 열 전체의 집합은 가산이고(가산집합의 부분집합·상·곱집합의 (4)의 (iii)), $\mathfrak{M}$이 실현하는 $n$-타입 전체는 그 집합의 상이므로 가산이다. $\operatorname{Tp}_n(T)$가 가산이 아니면 둘은 다르다. 뒤 문장은 (5)의 (iii)과 (6)에서 나온다.
:::

## 예시와 반례

:::example[두 제곱근의 타입]
$\sqrt{2}$와 $-\sqrt{2}$를 $\mathbb{C}$의 원소로 보면 둘 다 $\mathbb{Q}[Y]$의 모닉 기약 다항식 $Y^2 - 2$의 근입니다. (4)의 (i)에 의해 $\mathbb{C}$에서 두 수의 타입은 같고, $L_{\mathrm{ring}}$의 $1$-논리식으로는 두 수를 가를 수 없습니다. 이 타입은 "$x_1$의 제곱은 $2$이다"를 적은 논리식 하나가 고립시킵니다.

순서가 있는 $\mathbb{R}$에서는 $\dot{0} \mathrel{\dot{<}} x_1$이 둘을 가릅니다. 두 타입 모두 (5)의 (iv)에 의해 고립되고, "$x_1$의 제곱은 $2$이고 $x_1$은 양수이다"가 $\sqrt{2}$의 타입을 고립시킵니다. 해가 하나뿐인 논리식이므로 (3)에서 바로 나옵니다.
:::

:::example[표수 2 에서 다항식 $Y^2 + Y + [1]$]
$\mathbb{Z}_2$의 원소 $[0]$, $[1]$은 $g = Y^2 + Y + [1]$의 근이 아니므로 차수가 $2$인 $g$는 $\mathbb{Z}_2$ 위에서 기약입니다. 표수가 $2$인 대수적으로 닫힌 체 $F$에서 $b$가 $g$의 근이면 $b + 1$도 근이고 $b \ne b + 1$입니다. 두 원소의 타입은 $\tau_g$로 같습니다. (3)에서 $A$를 만족시키는 열이 $N$개여도 $A$를 원소로 갖는 타입은 $N$개보다 적을 수 있다는 예이기도 합니다. 여기서는 $N = 2$이고 타입은 하나입니다.
:::

:::example[라도 그래프에서 꼭짓점 셋의 타입]
$n = 3$일 때 (2)의 쌍 $(Q, R)$을 셉니다. $Q$의 동치류가 하나이면 $R = \emptyset$으로 $1$개, 동치류가 둘인 $Q$는 $3$개이고 두 동치류가 인접하거나 인접하지 않으므로 $6$개, 동치류가 셋인 $Q$는 하나이고 세 쌍마다 두 가지씩이므로 $8$개입니다. 모두 $15$개입니다. 같은 방법으로 $n = 4$이면 $1 + 7 \cdot 2 + 6 \cdot 2^3 + 2^6 = 127$개입니다. 어느 $n$에서나 유한 개이므로 [[ryll-nardzewski-theorem|릴–나르제프스키 정리]]와 맞습니다.
:::

:::example[모든 유리수보다 큰 원소의 타입]
$C_\tau = \mathbb{Q}$인 $\tau \in \operatorname{Tp}_1(T_{\mathrm{rcf}})$는 (5)의 (ii)에 의해 있고, $\mathbb{R}$은 이것을 생략합니다. 이런 $\tau$는 하나뿐입니다. $b$가 실폐체 $R$의 원소이고 모든 유리수의 상보다 크다고 합시다. $0$이 아닌 $f \in \mathbb{Z}[Y]$에 [[ordered-field|순서체]]의 (8)을 쓰면, 그 $B$가 유리수의 상이므로 $f$의 $b$에서의 부호는 최고차계수의 부호입니다. 그래서 $b$가 만족시키는 원자 논리식이 모두 정해지고, 양화사 제거에 의해 타입도 정해집니다. 특히 $b$와 $b + 1$은 타입이 같습니다.
:::

:::counterexample[(3)에서 모든 문장을 가르지 않는 이론]
[[fields-as-structures|체를 구조로 보기]]의 이론 $T_{\mathrm{field}}$를 생각합시다. $\mathbb{Z}_2$는 이 이론의 모형이고, $\top$을 만족시키는 원소는 $2$개입니다. 그러나 $\top$을 원소로 갖는 $T_{\mathrm{field}}$의 $1$-타입, 곧 모든 $1$-타입은 $2$개보다 많습니다. 소수 $p$마다 $\mathbb{Z}_p$의 원소 $[0]$의 타입에는 문장 $\underline{p} \doteq \dot{0}$이 들어 있고, 다른 소수에 대한 이런 문장은 들어 있지 않습니다. 모형 하나에서 센 것이 다른 모형에 대해 아무것도 말해 주지 않는 까닭은 $T_{\mathrm{field}}$가 모든 문장을 가르지 않기 때문입니다.
:::

## 확인 질문

:::check[$\mathbb{C}$는 $T^{(0)}$의 모든 $1$-타입을 실현하는가?]
그렇습니다. 모닉 기약 다항식은 $\mathbb{C}$에 근을 갖고, 초월수도 있기 때문입니다. $\mathbb{A}$는 $\tau_{\mathrm{tr}}$ 하나만 빼고 모두 실현합니다. $\mathbb{R}$은 $T_{\mathrm{rcf}}$의 $1$-타입을 모두 실현하지는 않습니다. 절단이 $\mathbb{Q}$인 타입을 생략합니다.
:::

:::check[(6)의 함수는 단사인가?]
아닙니다. $\mathfrak{N}$에서 $2$와 $4$를 나누는 소수는 $2$뿐이어서 두 수의 타입은 같은 집합 $\{2\}$에 대응합니다. 그러나 두 타입은 논리식 $x_1 \doteq \underline{2}$로 갈립니다. 비가산이라는 결론에는 전사라는 것만 있으면 됩니다.
:::

:::check[초월적인 실수의 타입은 고립되지 않는데, 그 절단은 유리수의 집합으로 정해진다. 두 말은 어긋나지 않는가?]
어긋나지 않습니다. 절단은 유리수마다 논리식 하나씩, 무한히 많은 논리식으로 적힙니다. 유한 개의 유리수와 견준 결과만으로는 실수가 놓일 구간 하나가 정해질 뿐이고 그 안에는 타입이 다른 실수가 많습니다. 고립된다는 것은 논리식 하나로 충분하다는 뜻입니다.
:::
