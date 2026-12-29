---
title: 반단순 리 대수의 근계
title_en: The Root System of a Semisimple Lie Algebra
aliases: [리 대수의 근계, 반단순 리 대수의 근의 집합은 근계이다, 카르탕 부분대수에 관한 근계, root system of a Lie algebra, roots of a semisimple Lie algebra form a root system]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 복소 반단순 리 대수의 근이 실수 위에서 생성하는 공간에 킬링 형식에서 온 내적을 주면, 근의 집합은 그 안의 근계이다. 계수는 극대 토랄 부분대수의 차원이고, 두 근 사이의 정수는 β(h_α)이다. 리 대수의 동형사상은 근계의 동형사상을 준다.
requires: [complex-field, rational-numbers-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, dual-space, inner-product-space, lie-algebra, simple-lie-algebra, radical-of-a-lie-algebra, toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root, root-spaces-are-one-dimensional, root-strings-in-a-semisimple-lie-algebra, root-system, two-roots-in-a-root-system, base-of-a-root-system, cartan-matrix-of-a-root-system]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21절 Root systems, 21.1 Abstract root systems, Proposition 21.3, p.105, 19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Example 19.14, p.96–97, Theorem 19.19, p.98, Corollary 19.20, p.99"
    checked: original
    note: "Proposition 21.3 이 (4)의 첫 문장과 (5)의 첫 등식이고, 출처의 증명은 Theorem 19.19 에서 바로 나온다는 한 줄이다. 양의 정부호라는 것은 Corollary 19.20 이 근 쪽이 아니라 h_α 들이 실수 위에서 생성하는 공간 쪽에서 적는다. 이 항목은 근 쪽에서 (α, α) 가 양의 유리수라는 것부터 따로 증명한다. 출처의 α∨ 는 E 의 쌍대공간의 원소이고 이 항목의 쌍대근은 E 의 원소이다. 예 '$\\mathfrak{sl}_3(\\mathbb{C})$의 근의 길이와 각' 의 근은 Example 19.14 에서 n = 3 인 경우이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Exercise 1.2.4, p.9; Chapter 2, 2.3 The Weyl group, p.63–64 의 E 와 내적을 정하는 문단, Remark 2.3.3, p.64, Remark 2.3.13, p.70; 2.6 The structure constants N_{α,β}, Lemma 2.6.2, p.91–92, Lemma 2.6.3, p.92"
    checked: original
    note: "출처도 근이 생성하는 실벡터공간 E 를 쓰지만, 내적은 킬링 형식이 아니라 바일 군의 원소마다 옮긴 값을 모두 더해 만든다. Remark 2.3.3 과 Lemma 2.6.2 가 (4)의 n(λ, α) = λ(h_α), Lemma 2.6.3 이 (5)의 (ii), Remark 2.3.13 이 (5)의 (iii)에 해당한다. 출처는 단순근이 있다는 것을 카르탕–킬링 유형의 정의에 넣고, 이 항목은 근계의 밑에서 얻는다. 반례 '반단순이 아니면 근의 집합이 근계가 아닐 수 있다' 의 2차원 리 대수는 Exercise 1.2.4 의 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. $L = \{0_L\}$도 허락한다. 근의 집합 $\Phi$, 범함수를 $\mathfrak{t}$의 원소로 바꾸는 $t_\lambda$, $\mathfrak{t}^\vee$ 위의 형식 $(\lambda, \mu)$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$는 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 것이다. 근계와 $n(v, \alpha)$, 반사 $s_\alpha$, 쌍대근 $\alpha^\vee$, 근계의 동형사상은 [[root-system|근계]], 밑은 [[base-of-a-root-system|근계의 밑]], 카르탕 행렬은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 것이다.

$\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (2)의 함수이고, 실수를 복소수 자리에 쓰면 그 항목의 (3)의 약속으로 읽는다. 복소수 $z$가 실수 $x$에 대하여 $z = \iota(x)$이면 "$z$의 값은 실수 $x$이다"라고 한다.

**근이 생성하는 실벡터공간.** $\mathfrak{t}^\vee$를 [[lie-algebra|리 대수]]의 (8)의 (i)과 같이 $\mathbb{R}$ 위로 보고
$$
E = \operatorname{span}_{\mathbb{R}} \Phi
$$
라 하자. 곧 $E$는 실수 계수를 갖는 근의 일차결합 전체이다. $\Phi = \emptyset$이면 $E = \{0\}$이다.

다음이 성립한다.

1. (유리수 값) $\alpha, \beta \in \Phi$이면 $(\alpha, \beta)$의 값은 유리수이고, $(\alpha, \alpha)$의 값은 양의 유리수이다.
2. (기저) $\ell = \dim_{\mathbb{C}} \mathfrak{t}$라 하자. $\alpha_1, \dots, \alpha_\ell$이 모든 항이 $\Phi$의 원소인 $\mathfrak{t}^\vee$의 $\mathbb{C}$ 위의 기저이면, 모든 근은 유리수 $q_1, \dots, q_\ell$로 $q_1\alpha_1 + \cdots + q_\ell\alpha_\ell$로 쓸 수 있고, $\alpha_1, \dots, \alpha_\ell$은 $E$의 $\mathbb{R}$ 위의 기저이다. 이런 기저가 있으므로 $\dim_{\mathbb{R}} E = \dim_{\mathbb{C}} \mathfrak{t}$이다.
3. (내적) $\lambda, \mu \in E$이면 $(\lambda, \mu)$의 값은 실수이다. 이 실수를 $\langle \lambda, \mu \rangle$로 쓰면 이것은 $E$ 위의 [[inner-product-space|내적]]이다.
4. (근계) $\Phi$는 이 내적을 준 $E$ 안의 근계이고 그 계수는 $\dim_{\mathbb{C}} \mathfrak{t}$이다. 이것을 **$\mathfrak{t}$에 관한 $L$의 근계**라 한다. 모든 $\alpha \in \Phi$와 $\lambda \in E$에서
   $$
   \begin{aligned}
   n(\lambda, \alpha) &= \lambda(h_\alpha), \\
   s_\alpha(\lambda) &= \lambda - \lambda(h_\alpha)\alpha
   \end{aligned}
   $$
   이다. 첫째 식은 오른쪽의 값이 왼쪽의 실수라는 뜻이다. [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 근열은 [[two-roots-in-a-root-system|근계의 두 근]]의 근열과 같다. $\Phi = \emptyset$인 것은 정확히 $L = \{0_L\}$일 때이다.
5. (밑과 $h_\alpha$) 모든 $\alpha \in \Phi$에서 $t_{\alpha^\vee} = h_\alpha$이다. $\{\alpha_1, \dots, \alpha_\ell\}$이 $\Phi$의 밑이고 $\alpha_i$가 서로 다르면 다음이 성립한다.
   - (i) $\alpha_1, \dots, \alpha_\ell$은 $\mathfrak{t}^\vee$의, $h_{\alpha_1}, \dots, h_{\alpha_\ell}$은 $\mathfrak{t}$의 $\mathbb{C}$ 위의 기저이다.
   - (ii) $\beta \in \Phi$이면 $h_\beta$는 정수 $k_1, \dots, k_\ell$로 $k_1h_{\alpha_1} + \cdots + k_\ell h_{\alpha_\ell}$로 쓸 수 있고, 이 정수들은 모두 $0$ 이상이거나 모두 $0$ 이하이다.
   - (iii) $\ell \ge 1$이면 번호 붙인 밑 $\alpha_1, \dots, \alpha_\ell$의 카르탕 행렬의 $(i, j)$ 성분은 $c_{ij} = n(\alpha_j, \alpha_i) = \alpha_j(h_{\alpha_i})$이다.
6. (동형사상) $L'$이 $\mathbb{C}$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수의 동형사상이라 하자. $\mathfrak{t}' = \varphi(\mathfrak{t})$에 관한 $L'$의 근계를 $E'$ 안의 $\Phi'$이라 하고, $\lambda \in \mathfrak{t}^\vee$에 대하여 $\lambda' \in (\mathfrak{t}')^\vee$을 $\lambda'(\varphi(h)) = \lambda(h)$($h \in \mathfrak{t}$)로 정하자. 그러면 $\lambda$를 $\lambda'$으로 보내는 함수 $E \to E'$은 내적을 보존하는 벡터공간의 동형사상이고 $\Phi$에서 $\Phi'$으로의 근계의 동형사상이다. 모든 $\alpha \in \Phi$에서 $\varphi(h_\alpha) = h_{\alpha'}$이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and let $\mathfrak{t}$ be a maximal toral subalgebra of $L$. The case $L = \{0_L\}$ is allowed. The set of roots $\Phi$, the element $t_\lambda$ of $\mathfrak{t}$ corresponding to a functional $\lambda$ and the form $(\lambda, \mu)$ on $\mathfrak{t}^\vee$ are those of the root space decomposition, and $h_\alpha$ is that of the $\mathfrak{sl}_2$-triples. Root systems, $n(v, \alpha)$, the reflections $s_\alpha$, the coroots $\alpha^\vee$, isomorphisms of root systems, bases and Cartan matrices are as defined for root systems.

Let $\iota : \mathbb{R} \to \mathbb{C}$ be the standard embedding. A real number written where a complex number is expected is read through $\iota$. If a complex number $z$ satisfies $z = \iota(x)$ for a real number $x$, we say that the value of $z$ is the real number $x$.

**The real vector space spanned by the roots.** View $\mathfrak{t}^\vee$ as a vector space over $\mathbb{R}$ and put
$$
E = \operatorname{span}_{\mathbb{R}} \Phi.
$$
That is, $E$ consists of all linear combinations of roots with real coefficients. If $\Phi = \emptyset$ then $E = \{0\}$.

The following hold.

1. (Rational values) If $\alpha, \beta \in \Phi$, then the value of $(\alpha, \beta)$ is rational, and the value of $(\alpha, \alpha)$ is a positive rational number.
2. (Bases) Let $\ell = \dim_{\mathbb{C}} \mathfrak{t}$. If $\alpha_1, \dots, \alpha_\ell$ is a basis of $\mathfrak{t}^\vee$ over $\mathbb{C}$ all of whose terms lie in $\Phi$, then every root can be written as $q_1\alpha_1 + \cdots + q_\ell\alpha_\ell$ with rational numbers $q_1, \dots, q_\ell$, and $\alpha_1, \dots, \alpha_\ell$ is a basis of $E$ over $\mathbb{R}$. Such a basis exists, so $\dim_{\mathbb{R}} E = \dim_{\mathbb{C}} \mathfrak{t}$.
3. (Inner product) If $\lambda, \mu \in E$, then the value of $(\lambda, \mu)$ is real. Writing $\langle \lambda, \mu \rangle$ for this real number, we obtain an inner product on $E$.
4. (Root system) $\Phi$ is a root system in $E$ with this inner product, and its rank is $\dim_{\mathbb{C}} \mathfrak{t}$. It is called the **root system of $L$ with respect to $\mathfrak{t}$**. For all $\alpha \in \Phi$ and $\lambda \in E$,
   $$
   \begin{aligned}
   n(\lambda, \alpha) &= \lambda(h_\alpha), \\
   s_\alpha(\lambda) &= \lambda - \lambda(h_\alpha)\alpha.
   \end{aligned}
   $$
   The first equation says that the value of the right-hand side is the real number on the left. The root strings of a semisimple Lie algebra are the same as the root strings of the root system. We have $\Phi = \emptyset$ exactly when $L = \{0_L\}$.
5. (Bases and $h_\alpha$) For every $\alpha \in \Phi$ we have $t_{\alpha^\vee} = h_\alpha$. If $\{\alpha_1, \dots, \alpha_\ell\}$ is a base of $\Phi$ with distinct $\alpha_i$, the following hold.
   - (i) $\alpha_1, \dots, \alpha_\ell$ is a basis of $\mathfrak{t}^\vee$ and $h_{\alpha_1}, \dots, h_{\alpha_\ell}$ is a basis of $\mathfrak{t}$, both over $\mathbb{C}$.
   - (ii) If $\beta \in \Phi$, then $h_\beta$ can be written as $k_1h_{\alpha_1} + \cdots + k_\ell h_{\alpha_\ell}$ with integers $k_1, \dots, k_\ell$, and these integers are all $\ge 0$ or all $\le 0$.
   - (iii) If $\ell \ge 1$, the $(i, j)$ entry of the Cartan matrix of the ordered base $\alpha_1, \dots, \alpha_\ell$ is $c_{ij} = n(\alpha_j, \alpha_i) = \alpha_j(h_{\alpha_i})$.
6. (Isomorphisms) Let $L'$ be a Lie algebra over $\mathbb{C}$ and let $\varphi : L \to L'$ be an isomorphism of Lie algebras. Let $\Phi'$ in $E'$ be the root system of $L'$ with respect to $\mathfrak{t}' = \varphi(\mathfrak{t})$, and for $\lambda \in \mathfrak{t}^\vee$ define $\lambda' \in (\mathfrak{t}')^\vee$ by $\lambda'(\varphi(h)) = \lambda(h)$ for $h \in \mathfrak{t}$. Then the function $E \to E'$ sending $\lambda$ to $\lambda'$ is an isomorphism of vector spaces preserving the inner products, and it is an isomorphism of root systems from $\Phi$ to $\Phi'$. For every $\alpha \in \Phi$ we have $\varphi(h_\alpha) = h_{\alpha'}$.
:::

## 직관

리 대수에서 얻은 근은 복소벡터공간 $\mathfrak{t}^\vee$의 원소이고, 근계는 실내적공간의 유한집합입니다. 두 이야기를 이으려면 복소수의 세계에서 길이와 각을 잴 수 있는 실수의 공간을 찾아야 합니다.

$\mathfrak{t}^\vee$ 전체에는 그런 길이가 없습니다. 복소수의 제곱은 음수도 되므로 $(\lambda, \lambda)$는 아무 복소수나 될 수 있습니다. 그런데 근끼리는 정수로 이어져 있습니다. $\beta(h_\alpha)$가 모두 정수이기 때문입니다. 킬링 형식은 근의 값을 제곱해서 더한 것이므로, 정수들이 $(\alpha, \alpha)$를 양의 유리수로 묶어 둡니다.

그래서 근의 실수 계수 일차결합만 모으면 $(\lambda, \lambda)$가 실수의 제곱의 합이 되고, $0$이 아닌 한 양수입니다. $E$는 $\mathfrak{t}^\vee$ 안에 비스듬히 놓인 실수의 뼈대입니다. 실수 위의 차원은 $\mathfrak{t}^\vee$의 절반이지만, 복소수배를 허락하면 전체를 다시 채웁니다.

근계의 나머지 조건은 앞 단원들에서 이미 보인 것입니다. 이 항목이 하는 일은 말을 맞추는 것입니다. 정수 $n(\beta, \alpha)$를 이제 두 가지로 읽을 수 있습니다. 하나는 두 벡터의 길이와 각이고, 다른 하나는 $h_\alpha$가 $\beta$의 근 공간에 작용하는 고윳값입니다.

## 증명

:::idea
$(\alpha, \alpha)$는 모든 근 $\beta$에 대한 $(\beta, \alpha)^2$의 합이고, $(\beta, \alpha)$는 정수 $\beta(h_\alpha)$에 $(\alpha, \alpha)/2$를 곱한 것이다. 이 둘을 합치면 $(\alpha, \alpha)$가 양의 유리수의 역수로 나온다. 그다음에는 유리수 계수 연립일차방정식을 풀어 근의 좌표가 유리수임을 본다.
:::

:::hint
$N = (\alpha, \alpha)$라 하고 $N = \sum_{\beta} (\beta, \alpha)^2$의 두 쪽을 $N^2$으로 나누어 본다.
:::

:::hint
$\beta = \sum_i q_i\alpha_i$의 두 쪽과 $\alpha_j$의 형식의 값을 적으면 $q_i$에 대한 연립일차방정식이 된다. 계수는 모두 유리수이다. 해가 $\mathbb{Q}$에서 이미 있다는 것을 보인다.
:::

:::hint
$\lambda \in E$이면 $(\lambda, \lambda) = \sum_\beta (\beta, \lambda)^2$은 실수의 제곱의 합이다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "삼중의 (n)"은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], "일차원의 (n)"은 [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (n)이다. 형식 $(\cdot, \cdot)$는 $\mathfrak{t}^\vee$ 위의 비퇴화인 대칭 쌍선형 범함수이고(분해의 (5)), 일차원의 (5)에 의해 모든 $\lambda, \mu \in \mathfrak{t}^\vee$에서
$$
(\lambda, \mu) = \sum_{\beta \in \Phi} (\beta, \lambda)(\beta, \mu) \qquad (*)
$$
이다. $\Phi$는 유한집합이다(분해의 (1)).

**1의 증명.** $\alpha \in \Phi$이고 $N = (\alpha, \alpha)$라 하자. 삼중의 (1)과 (2)의 (i)에 의해 $N \ne 0$이고 모든 $\beta \in \Phi$에서 $(\beta, \alpha) = \beta(h_\alpha) N / 2$이다. $(*)$에 넣으면
$$
N = \frac{N^2}{4} \sum_{\beta \in \Phi} \beta(h_\alpha)^2
$$
이므로, $r = \frac{1}{4}\sum_{\beta \in \Phi} \beta(h_\alpha)^2$으로 두면 $Nr = 1$이다. 삼중의 (5)에 의해 $\beta(h_\alpha)$는 모두 정수이므로 $r$의 값은 유리수이고, $\beta = \alpha$의 항이 $\alpha(h_\alpha)^2 = 4$이므로 $r \ge 1$이다. 따라서 $N = 1/r$의 값은 양의 유리수이다. $\beta \in \Phi$이면 $(\beta, \alpha) = \beta(h_\alpha) N/2$의 값도 유리수이다.

**2의 증명.** 모든 항이 $\Phi$의 원소인 $\mathfrak{t}^\vee$의 기저가 있고(분해의 (4)), 그 길이는 $\dim_{\mathbb{C}} \mathfrak{t}^\vee = \ell$이다([[dual-space|쌍대공간과 쌍대기저]]의 (3)). $\ell = 0$이면 $\mathfrak{t}^\vee = \{0\}$이므로 $\Phi = \emptyset$이고 $E = \{0\}$이며, 빈 열은 $E$의 기저이다. $\ell \ge 1$이고 $\alpha_1, \dots, \alpha_\ell$이 그런 기저라 하자. (1)에 의해 $(\alpha_i, \alpha_j)$의 값은 유리수 $g_{ij}$이다. [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 선형사상 $G : \mathbb{Q}^\ell \to \mathbb{Q}^\ell$을 $G(q)$의 $j$번째 항이 $\sum_{i=1}^{\ell} q_i g_{ij}$인 것으로 정한다.

$G(q) = 0$이라 하고 $\lambda = q_1\alpha_1 + \cdots + q_\ell\alpha_\ell \in \mathfrak{t}^\vee$라 하자. 모든 $j$에서 $(\lambda, \alpha_j) = 0$이고 $\alpha_j$들은 $\mathfrak{t}^\vee$를 생성하므로 모든 $\mu \in \mathfrak{t}^\vee$에서 $(\lambda, \mu) = 0$이다. 형식이 비퇴화이므로 $\lambda = 0$이고, $\alpha_i$가 일차독립이므로 모든 $q_i$는 $0$이다. 따라서 $G$는 단사이고, 차원이 같은 두 공간 사이의 선형사상이므로 전사이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)).

$\beta \in \Phi$라 하자. (1)에 의해 $(\beta, \alpha_j)$의 값은 모두 유리수이므로, 모든 $j$에서 $\sum_i q_i(\alpha_i, \alpha_j) = (\beta, \alpha_j)$인 유리수 $q_1, \dots, q_\ell$이 있다. $\beta - (q_1\alpha_1 + \cdots + q_\ell\alpha_\ell)$과 모든 $\alpha_j$의 형식의 값이 $0$이므로, 앞에서와 같이 비퇴화에 의해 $\beta = q_1\alpha_1 + \cdots + q_\ell\alpha_\ell$이다.

그러므로 $E$의 모든 원소는 $\alpha_1, \dots, \alpha_\ell$의 실수 계수 일차결합이다. $\alpha_1, \dots, \alpha_\ell$은 $\mathbb{C}$ 위에서 일차독립이므로 실수 계수로도 일차독립이다. 곧 이것은 $E$의 $\mathbb{R}$ 위의 기저이다.

**3의 증명.** $\lambda, \mu \in E$는 근의 실수 계수 일차결합이므로 쌍선형성과 (1)에 의해 $(\lambda, \mu)$의 값은 실수이다. $\langle \lambda, \mu \rangle$가 대칭이고 첫째 자리에 대해 $\mathbb{R}$-선형인 것은 $(\cdot, \cdot)$가 대칭 쌍선형 범함수이고 $\iota$가 합과 곱을 보존하기 때문이다. $(*)$에 의해
$$
\langle \lambda, \lambda \rangle = \sum_{\beta \in \Phi} \langle \beta, \lambda \rangle^2 \ge 0
$$
이다. $\langle \lambda, \lambda \rangle = 0$이면 모든 $\beta \in \Phi$에서 $(\beta, \lambda) = 0$이고, $\Phi$가 $\mathbb{C}$ 위에서 $\mathfrak{t}^\vee$를 생성하므로(분해의 (4)) 비퇴화에 의해 $\lambda = 0$이다. $E = \{0\}$일 때도 이 증명은 그대로 맞는다.

**4의 증명.** [[root-system|근계]]의 네 조건을 본다. (i) $\Phi$는 유한집합이고 $0 \notin \Phi$이며 $\operatorname{span} \Phi = E$이다. (ii) $\alpha \in \Phi$, $c$가 실수이고 $c\alpha \in \Phi$이면 일차원의 (2)에 의해 $\iota(c)$는 $1$이거나 $-1$이므로 $c$도 그렇다. (iv) $\alpha \in \Phi$, $\lambda \in E$이면 삼중의 (2)의 (i)에 의해
$$
\lambda(h_\alpha) = \frac{2(\lambda, \alpha)}{(\alpha, \alpha)}
$$
의 값은 $2\langle \lambda, \alpha \rangle / \langle \alpha, \alpha \rangle = n(\lambda, \alpha)$이다. $\beta \in \Phi$이면 이것은 정수이다(삼중의 (5)). (iii) 따라서 $s_\alpha(\lambda) = \lambda - \lambda(h_\alpha)\alpha$이고, $\beta \in \Phi$이면 [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]]의 (2)에 의해 $s_\alpha(\beta) \in \Phi$이다.

계수는 $\dim_{\mathbb{R}} E$이고 (2)에 의해 $\dim_{\mathbb{C}} \mathfrak{t}$이다. $\beta \ne \alpha$, $\beta \ne -\alpha$일 때 두 곳의 근열은 모두 $\beta + k\alpha \in \Phi$인 정수 $k$ 전체로 정해지는 같은 열이다. 마지막 문장은 분해의 (4)이다.

**5의 증명.** $\alpha^\vee = \frac{2}{\langle \alpha, \alpha \rangle}\alpha$이고 $\lambda$를 $t_\lambda$로 보내는 함수는 $\mathbb{C}$-선형이므로(분해의 (5)) $t_{\alpha^\vee} = \frac{2}{(\alpha, \alpha)}t_\alpha = h_\alpha$이다.

(i) 밑은 $E$의 기저이고 원소를 $\ell$개 갖는다([[base-of-a-root-system|근계의 밑]]의 (4)의 (i)). 모든 근이 $\alpha_1, \dots, \alpha_\ell$의 일차결합이고 $\Phi$는 $\mathfrak{t}^\vee$를 생성하므로 $\alpha_1, \dots, \alpha_\ell$은 $\ell$차원 공간 $\mathfrak{t}^\vee$를 생성하는 길이 $\ell$인 열이다. 이 열의 부분열 가운데 $\mathfrak{t}^\vee$의 기저인 것이 있고([[basis-over-a-field|체 위의 기저와 좌표]]의 (6)) 그 길이는 $\ell$이므로, 그것은 열 전체이다. $\alpha_i^\vee$은 $\alpha_i$의 $0$이 아닌 실수배이므로 $\alpha_1^\vee, \dots, \alpha_\ell^\vee$도 $\mathfrak{t}^\vee$의 기저이다. $\lambda$를 $t_\lambda$로 보내는 동형사상은 이것을 $\mathfrak{t}$의 기저 $h_{\alpha_1}, \dots, h_{\alpha_\ell}$로 보낸다.

(ii) $\{\alpha_1^\vee, \dots, \alpha_\ell^\vee\}$은 쌍대 근계 $\Phi^\vee$의 밑이므로(근계의 밑의 (8)) $\beta^\vee = k_1\alpha_1^\vee + \cdots + k_\ell\alpha_\ell^\vee$이고 정수 $k_i$는 모두 $0$ 이상이거나 모두 $0$ 이하이다. 두 쪽에 $\lambda$를 $t_\lambda$로 보내는 함수를 쓰면 된다. (iii)은 카르탕 행렬의 정의와 (4)이다.

**6의 증명.** $L'$은 $L$과 동형이므로 유한차원이고 반단순이다. 분해의 (7)에 의해 $\mathfrak{t}'$은 $L'$의 극대 토랄 부분대수이고 $\Phi' = \{\alpha' : \alpha \in \Phi\}$이며 $(\lambda', \mu') = (\lambda, \mu)$이다. $\lambda$를 $\lambda'$으로 보내는 함수 $\mathfrak{t}^\vee \to (\mathfrak{t}')^\vee$은 $\varphi^{-1}$의 제한과 합성하는 것이므로 $\mathbb{C}$-선형인 전단사이다. 이것은 $\Phi$를 $\Phi'$으로 보내므로 $E$를 $E'$ 위로 보내고, $E \to E'$은 $\mathbb{R}$ 위의 벡터공간의 동형사상이다. 두 내적은 두 형식의 값이므로 내적을 보존하고, 따라서 모든 $\alpha, \beta \in \Phi$에서 $n(\beta', \alpha') = n(\beta, \alpha)$이다. $\varphi(h_\alpha) = h_{\alpha'}$은 삼중의 (6)이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 근계]
$\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(H)$이고 근은 $\alpha(H) = 2$인 $\alpha$와 $-\alpha$입니다. $h_\alpha = H$입니다. (1)의 증명의 식으로 $r = \frac{1}{4}(2^2 + (-2)^2) = 2$이므로 $\langle \alpha, \alpha \rangle = \frac{1}{2}$입니다. $\mathfrak{t}^\vee$는 복소수 위에서 $1$차원이고, 그 안에서 $E = \mathbb{R}\alpha$는 직선 하나입니다. $\{\alpha, -\alpha\}$는 계수 $1$인 근계입니다.
:::

:::example[$\mathfrak{sl}_3(\mathbb{C})$의 근의 길이와 각]
$\mathfrak{t}$가 대각합이 $0$인 대각행렬 전체이고 $\alpha = \varepsilon_1 - \varepsilon_2$, $\beta = \varepsilon_2 - \varepsilon_3$이라 합시다. $\varepsilon_i$는 $i$번째 대각성분입니다. $h_\alpha = \operatorname{diag}(1, -1, 0)$에서 여섯 근의 값은 $2, -2, 1, -1, 1, -1$이므로 $r = \frac{1}{4}(4 + 4 + 1 + 1 + 1 + 1) = 3$이고 $\langle \alpha, \alpha \rangle = \frac{1}{3}$입니다. $\beta(h_\alpha) = -1$이므로 $\langle \beta, \alpha \rangle = -\frac{1}{6}$입니다. $\langle \beta, \beta \rangle$도 $\frac{1}{3}$이어서 두 근은 $120°$를 이룹니다. 유리수 계수는 여기서 정수이고, 나머지 양근은 $\alpha + \beta$입니다.
:::

:::counterexample[$\mathfrak{t}^\vee$ 전체에서는 $(\lambda, \lambda) = 0$이어도 $\lambda \ne 0$일 수 있다]
위의 $\mathfrak{sl}_3(\mathbb{C})$에서 $c$가 복소수이고 $\lambda = \alpha + c\beta$이면
$$
\begin{aligned}
(\lambda, \lambda) &= \frac{1}{3} - \frac{c}{3} + \frac{c^2}{3} \\
&= \frac{1}{3}(1 - c + c^2)
\end{aligned}
$$
입니다. $c^2 - c + 1 = 0$인 복소수 $c$를 잡으면 $\lambda \ne 0$인데 $(\lambda, \lambda) = 0$입니다. $c$가 실수이면 $1 - c + c^2 = (c - \frac{1}{2})^2 + \frac{3}{4} > 0$이므로 $E$ 안에서는 이런 일이 없습니다.
:::

:::counterexample[반단순이 아니면 근의 집합이 근계가 아닐 수 있다]
$[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수는 [[simple-lie-algebra|단순 리 대수]]의 (4)에 나온 것입니다. $T = \operatorname{span}_{\mathbb{C}}(x)$는 토랄 부분대수이고, $y$는 $\alpha(x) = 1$인 범함수 $\alpha$의 동시 고유공간을 생성합니다. $0$이 아닌 범함수 가운데 동시 고유공간이 $\{0\}$이 아닌 것은 $\alpha$뿐입니다. $\{\alpha\}$에는 $-\alpha$가 없으므로 어떤 내적을 주어도 근계가 아닙니다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{C}} \mathfrak{t} = 2$이면 $\mathbb{R}$ 위로 본 $\mathfrak{t}^\vee$와 $E$의 차원은 각각 얼마인가?]
$\mathbb{R}$ 위로 본 $\mathfrak{t}^\vee$는 $4$차원이고 $E$는 $2$차원입니다. $\alpha_1, \alpha_2$가 근으로 된 $\mathfrak{t}^\vee$의 기저이면 $\alpha_1, i\alpha_1, \alpha_2, i\alpha_2$가 실수 위의 기저이고, $E$에는 그 가운데 $\alpha_1$과 $\alpha_2$의 실수 계수 결합만 있습니다.
:::

:::check[카르탕 행렬의 $(1, 2)$ 성분은 $\alpha_1(h_{\alpha_2})$인가, $\alpha_2(h_{\alpha_1})$인가?]
$\alpha_2(h_{\alpha_1})$입니다. $c_{12} = n(\alpha_2, \alpha_1)$이고 (4)에 의해 $n(\lambda, \alpha) = \lambda(h_\alpha)$입니다. 앞 첨자가 $h$에 붙습니다.
:::
