---
title: 반단순 리 대수의 근 공간 분해
title_en: Root Space Decomposition of a Semisimple Lie Algebra
aliases: [근 공간, 근 공간 분해, 반단순 리 대수의 근, 카르탕 분해, root space, root space decomposition, roots of a semisimple Lie algebra]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 복소 반단순 리 대수는 극대 토랄 부분대수 𝔱 와 0이 아닌 범함수마다의 동시 고유공간으로 나뉜다. 이 범함수가 근이다. 근 α 와 −α 의 공간은 킬링 형식으로 짝을 이루고, 킬링 형식은 𝔱 위의 범함수를 𝔱 의 원소로 바꾸어 준다.
requires: [dimension-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, trace-of-linear-map-over-a-field, internal-direct-sum-of-submodules, dual-space, bilinear-map-over-a-field, common-kernel-of-nilpotent-maps, lie-algebra, direct-sum-of-lie-algebras, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, semisimple-iff-killing-form-nondegenerate, irreducible-linear-lie-algebra, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, toral-subalgebra, centralizer-of-a-maximal-toral-subalgebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Proposition 19.11, Definition 19.12, Proposition 19.13, Example 19.14, p.96–97, Lemma 19.15 와 그 앞의 문단, p.97, Theorem 19.19 의 (i)과 그 증명, p.98, Corollary 19.20 의 증명, p.99"
    checked: original
    note: "Proposition 19.11 이 (1), (2)와 (3)의 (i), (ii), Corollary 19.20 의 증명에 나오는 고윳값의 제곱의 합이 (3)의 (iii)의 식, Theorem 19.19 의 (i)이 (4), Lemma 19.15 와 그 앞의 문단이 (5)와 (6)이다. 출처는 아무 비퇴화 불변 대칭 쌍선형 형식으로 적고, 이 항목은 킬링 형식만 쓴다. 출처의 H_α 가 이 항목의 t_α 이고, 출처의 h_α 는 뒤 항목의 h_α 이다. 출처는 근의 집합을 이 자리에서 근계(root system)라 부르고, 이 항목은 그 말을 쓰지 않고 근의 집합이라고만 한다. 예 '대각합이 0인 3차 행렬의 근' 은 Example 19.14 의 n = 3 인 경우와 같은 대상이고, 이 항목은 거기에 킬링 형식과 t_α 의 계산을 더했다. 예 '두 아이디얼의 직합' 은 Proposition 19.13 의, 단순 리 대수의 직합에서 근계가 나뉜다는 것의 한 경우이다. 별명 카르탕 분해라는 말을 이 출처는 44.4절 Theorem 44.13(p.229)에서 군의 다른 분해에 쓴다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.1 Weights and weight spaces, Lemma 2.1.9, p.50, Example 2.1.12, p.52, 2.2 Lie algebras of Cartan–Killing type, Definition 2.2.1, p.53, Example 2.2.12, p.58–59, Exercise 2.2.20, p.62"
    checked: original
    note: "Definition 2.2.1 은 근의 집합과 근 공간 분해를 정하고, 이 분해를 카르탕 분해(Cartan decomposition)라 부른다. 별명은 이것을 따른다. 출처의 정의는 반단순이라는 가정이 아니라 카르탕–킬링 유형이라는 조건에서 출발한다. Lemma 2.1.9 는 (2)의 근 공간의 원소가 ad-멱영이라는 것에 해당한다. Example 2.2.12 의 n = 3 인 경우는 예 '대각합이 0인 3차 행렬의 근' 과, Exercise 2.2.20 의 직접곱은 예 '두 아이디얼의 직합' 과 겹친다. Example 2.1.12 의 δ = 2 인 경우는 반례 '반단순이 아니면 근의 부호가 짝을 이루지 않는다' 와 같은 발상이고 리 대수는 다르다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 2. Weights and Roots, 식 (6.3), p.104; 7. Complex Semisimple Lie Algebras, Definition 6.24, p.115, Theorem 6.31 의 2, p.117"
    checked: original
    note: "Definition 6.24 의 근과 근 공간은 이 항목의 것과 같다. Theorem 6.31 의 2 는 근의 부호를 바꾼 것도 근이라는 것이고 증명 없이 적혀 있다. 식 (6.3)은 sl(3; C) 의 여섯 근을 두 대각행렬에서의 값의 쌍으로 적으며, 예 '대각합이 0인 3차 행렬의 근' 과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. $L = \{0_L\}$도 허락한다. $\lambda \in \mathfrak{t}^\vee$에 대하여
$$
\begin{aligned}
L_\lambda = \{x \in L : \ &\text{모든 } h \in \mathfrak{t}\text{에서} \\
&[h, x] = \lambda(h)x\}
\end{aligned}
$$
는 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]에서 $T = \mathfrak{t}$로 둔 것이다. 킬링 형식 $\operatorname{Kil}_L$과 비퇴화는 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]], ad-멱영은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]], 부분공간의 괄호 $[U, W]$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 쌍대공간 $\mathfrak{t}^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $\mathfrak{t}^\vee$의 영벡터를 $0$으로 쓴다.

**근과 근 공간.**
$$
\begin{aligned}
\Phi = \{\alpha \in \mathfrak{t}^\vee : \ &\alpha \ne 0, \\
&L_\alpha \ne \{0_L\}\}
\end{aligned}
$$
의 원소를 $\mathfrak{t}$에 관한 $L$의 **근**(root)이라 하고, $\alpha \in \Phi$일 때 $L_\alpha$를 $\alpha$의 **근 공간**(root space)이라 한다. 다항식의 근과는 다른 말이다. $\Phi$는 $L$과 $\mathfrak{t}$에 따라 달라진다.

다음이 성립한다. $\lambda, \mu \in \mathfrak{t}^\vee$이다.

1. (근 공간 분해) $L_0 = \mathfrak{t}$이다. $\Phi$는 유한집합이고, 그 원소를 겹치지 않게 늘어놓은 열이 $\alpha_1, \dots, \alpha_r$이면 $L$은 $\mathfrak{t}, L_{\alpha_1}, \dots, L_{\alpha_r}$의 내부 직합이다. 따라서
   $$
   \begin{aligned}
   \dim_{\mathbb{C}} L &= \dim_{\mathbb{C}} \mathfrak{t} \\
   &\quad + \sum_{\alpha \in \Phi} \dim_{\mathbb{C}} L_\alpha
   \end{aligned}
   $$
   이다.
2. (괄호) $[L_\lambda, L_\mu] \subseteq L_{\lambda + \mu}$이다. $\alpha, \beta \in \Phi$이면 $[L_\alpha, L_\beta]$는 $\alpha + \beta \in \Phi$일 때 $L_{\alpha + \beta}$에, $\alpha + \beta = 0$일 때 $\mathfrak{t}$에 포함되고, 그 밖에는 $\{0_L\}$이다. $\alpha \in \Phi$이고 $x \in L_\alpha$이면 $x$는 ad-멱영이다.
3. (킬링 형식)
   - (i) $\lambda + \mu \ne 0$이면 모든 $x \in L_\lambda$, $y \in L_\mu$에서 $\operatorname{Kil}_L(x, y) = 0$이다.
   - (ii) $\alpha \in \Phi$이고 $x \in L_\alpha$, $x \ne 0_L$이면 $\operatorname{Kil}_L(x, y) \ne 0$인 $y \in L_{-\alpha}$가 있다. 따라서 $\alpha \in \Phi$이면 $-\alpha \in \Phi$이다.
   - (iii) 모든 $h, h' \in \mathfrak{t}$에서
     $$
     \begin{aligned}
     &\operatorname{Kil}_L(h, h') \\
     &= \sum_{\alpha \in \Phi} (\dim_{\mathbb{C}} L_\alpha)\, \alpha(h)\alpha(h')
     \end{aligned}
     $$
     이다.
4. (근의 생성) $h \in \mathfrak{t}$이고 모든 $\alpha \in \Phi$에서 $\alpha(h) = 0$이면 $h = 0_L$이다. 모든 항이 $\Phi$의 원소인 $\mathfrak{t}^\vee$의 기저가 있다. $\Phi = \emptyset$인 것은 정확히 $L = \{0_L\}$일 때이다.
5. (범함수를 $\mathfrak{t}$의 원소로) 모든 $h \in \mathfrak{t}$에서 $\lambda(h) = \operatorname{Kil}_L(t_\lambda, h)$인 $t_\lambda \in \mathfrak{t}$가 정확히 하나 있다. $\lambda$를 $t_\lambda$로 보내는 함수 $\mathfrak{t}^\vee \to \mathfrak{t}$는 벡터공간의 동형사상이다.
   $$
   (\lambda, \mu) = \operatorname{Kil}_L(t_\lambda, t_\mu)
   $$
   로 정하면 $(\lambda, \mu) = \lambda(t_\mu) = \mu(t_\lambda)$이고, 이것은 $\mathfrak{t}^\vee$ 위의 비퇴화인 대칭 쌍선형 범함수이다. 이 강의에서 $\mathfrak{t}^\vee$의 두 원소에 쓴 $(\lambda, \mu)$는 순서쌍이 아니라 이 복소수이다. 또 $\mathfrak{t}$의 모든 원소는 $\alpha \in \Phi$인 $t_\alpha$들의 일차결합이다.
6. ($L_\alpha$와 $L_{-\alpha}$의 괄호) $\alpha \in \Phi$이고 $x \in L_\alpha$, $y \in L_{-\alpha}$이면
   $$
   [x, y] = \operatorname{Kil}_L(x, y)\, t_\alpha
   $$
   이다. 따라서 $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(t_\alpha)$이고 이것은 $1$차원이다.
7. (동형사상) $L'$이 $\mathbb{C}$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수의 동형사상이라 하자. $\mathfrak{t}' = \varphi(\mathfrak{t})$는 $L'$의 극대 토랄 부분대수이다. $\lambda \in \mathfrak{t}^\vee$에 대하여 $\lambda' \in (\mathfrak{t}')^\vee$을 $\lambda'(\varphi(h)) = \lambda(h)$($h \in \mathfrak{t}$)로 정하면, $\varphi(L_\lambda) = L'_{\lambda'}$이고 $\mathfrak{t}'$에 관한 $L'$의 근의 집합은 $\{\alpha' : \alpha \in \Phi\}$이다. 또 $\varphi(t_\lambda) = t_{\lambda'}$이고 $(\lambda', \mu') = (\lambda, \mu)$이다. 프라임이 붙은 쪽은 $L'$과 $\mathfrak{t}'$에서 정한 것이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and let $\mathfrak{t}$ be a maximal toral subalgebra of $L$; $L = \{0_L\}$ is allowed. For $\lambda \in \mathfrak{t}^\vee$ put
$$
\begin{aligned}
L_\lambda = \{x \in L : \ &[h, x] = \lambda(h)x \\
&\text{for all } h \in \mathfrak{t}\}.
\end{aligned}
$$
The zero vector of $\mathfrak{t}^\vee$ is written $0$.

**Roots and root spaces.** The elements of
$$
\begin{aligned}
\Phi = \{\alpha \in \mathfrak{t}^\vee : \ &\alpha \ne 0, \\
&L_\alpha \ne \{0_L\}\}
\end{aligned}
$$
are called the **roots** of $L$ with respect to $\mathfrak{t}$, and for $\alpha \in \Phi$ the space $L_\alpha$ is called the **root space** of $\alpha$. This is a different notion from a root of a polynomial. The set $\Phi$ depends on $L$ and $\mathfrak{t}$.

The following hold for $\lambda, \mu \in \mathfrak{t}^\vee$.

1. (Root space decomposition) $L_0 = \mathfrak{t}$. The set $\Phi$ is finite, and if $\alpha_1, \dots, \alpha_r$ lists its elements without repetition, then $L$ is the internal direct sum of $\mathfrak{t}, L_{\alpha_1}, \dots, L_{\alpha_r}$. Hence
   $$
   \begin{aligned}
   \dim_{\mathbb{C}} L &= \dim_{\mathbb{C}} \mathfrak{t} \\
   &\quad + \sum_{\alpha \in \Phi} \dim_{\mathbb{C}} L_\alpha.
   \end{aligned}
   $$
2. (Brackets) $[L_\lambda, L_\mu] \subseteq L_{\lambda + \mu}$. For $\alpha, \beta \in \Phi$, the space $[L_\alpha, L_\beta]$ is contained in $L_{\alpha + \beta}$ if $\alpha + \beta \in \Phi$ and in $\mathfrak{t}$ if $\alpha + \beta = 0$, and is $\{0_L\}$ otherwise. If $\alpha \in \Phi$ and $x \in L_\alpha$, then $x$ is ad-nilpotent.
3. (Killing form)
   - (i) If $\lambda + \mu \ne 0$, then $\operatorname{Kil}_L(x, y) = 0$ for all $x \in L_\lambda$, $y \in L_\mu$.
   - (ii) If $\alpha \in \Phi$ and $x \in L_\alpha$, $x \ne 0_L$, then there is $y \in L_{-\alpha}$ with $\operatorname{Kil}_L(x, y) \ne 0$. Hence $\alpha \in \Phi$ implies $-\alpha \in \Phi$.
   - (iii) For all $h, h' \in \mathfrak{t}$,
     $$
     \begin{aligned}
     &\operatorname{Kil}_L(h, h') \\
     &= \sum_{\alpha \in \Phi} (\dim_{\mathbb{C}} L_\alpha)\, \alpha(h)\alpha(h').
     \end{aligned}
     $$
4. (The roots span) If $h \in \mathfrak{t}$ and $\alpha(h) = 0$ for all $\alpha \in \Phi$, then $h = 0_L$. There is a basis of $\mathfrak{t}^\vee$ all of whose terms are elements of $\Phi$. We have $\Phi = \emptyset$ exactly when $L = \{0_L\}$.
5. (From functionals to elements of $\mathfrak{t}$) There is exactly one $t_\lambda \in \mathfrak{t}$ with $\lambda(h) = \operatorname{Kil}_L(t_\lambda, h)$ for all $h \in \mathfrak{t}$. The function $\mathfrak{t}^\vee \to \mathfrak{t}$ sending $\lambda$ to $t_\lambda$ is an isomorphism of vector spaces. Putting
   $$
   (\lambda, \mu) = \operatorname{Kil}_L(t_\lambda, t_\mu),
   $$
   we have $(\lambda, \mu) = \lambda(t_\mu) = \mu(t_\lambda)$, and this is a nondegenerate symmetric bilinear functional on $\mathfrak{t}^\vee$. In this course, $(\lambda, \mu)$ written for two elements of $\mathfrak{t}^\vee$ is this complex number, not an ordered pair. Moreover, every element of $\mathfrak{t}$ is a linear combination of the $t_\alpha$ with $\alpha \in \Phi$.
6. (Bracket of $L_\alpha$ and $L_{-\alpha}$) If $\alpha \in \Phi$ and $x \in L_\alpha$, $y \in L_{-\alpha}$, then
   $$
   [x, y] = \operatorname{Kil}_L(x, y)\, t_\alpha.
   $$
   Hence $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(t_\alpha)$, which is $1$-dimensional.
7. (Isomorphisms) Let $L'$ be a Lie algebra over $\mathbb{C}$ and $\varphi : L \to L'$ an isomorphism of Lie algebras. Then $\mathfrak{t}' = \varphi(\mathfrak{t})$ is a maximal toral subalgebra of $L'$. For $\lambda \in \mathfrak{t}^\vee$, define $\lambda' \in (\mathfrak{t}')^\vee$ by $\lambda'(\varphi(h)) = \lambda(h)$ ($h \in \mathfrak{t}$). Then $\varphi(L_\lambda) = L'_{\lambda'}$, and the set of roots of $L'$ with respect to $\mathfrak{t}'$ is $\{\alpha' : \alpha \in \Phi\}$. Moreover $\varphi(t_\lambda) = t_{\lambda'}$ and $(\lambda', \mu') = (\lambda, \mu)$. The primed objects are those defined from $L'$ and $\mathfrak{t}'$.
:::

## 직관

$\mathfrak{sl}_2(\mathbb{C})$에는 $H$라는 축이 있고, $X$와 $Y$는 $\operatorname{ad}(H)$의 고윳값 $2$, $-2$의 고유벡터입니다. 모든 반단순 리 대수가 이런 모양이라는 것이 이 정리의 내용입니다. 축의 자리에 극대 토랄 부분대수 $\mathfrak{t}$가 들어가고, 고윳값이라는 수의 자리에 범함수 $\alpha$가 들어갑니다.

범함수를 "주소"로 생각하면 편합니다. $L_\alpha$는 주소가 $\alpha$인 칸이고, 주소 $0$의 칸이 $\mathfrak{t}$ 자신입니다. 괄호를 하면 주소가 더해집니다. $0$도 근도 아닌 주소에는 $0_L$밖에 없으므로, 괄호를 계산하지 않고도 $[x, y] = 0_L$임을 아는 경우가 많습니다.

킬링 형식은 주소가 $\alpha$인 칸과 $-\alpha$인 칸만 서로 보게 합니다. 킬링 형식이 비퇴화이므로 근 $\alpha$가 있으면 짝이 되는 근 $-\alpha$도 있어야 합니다. 그래서 근의 집합은 원점에 대하여 대칭입니다.

(5)는 말을 바꾸는 사전입니다. 킬링 형식이 $\mathfrak{t}$에서 비퇴화이므로 범함수 $\lambda$마다 그것을 나타내는 $\mathfrak{t}$의 원소 $t_\lambda$가 하나씩 있습니다. 이 사전으로 $\mathfrak{t}$ 위의 형식을 $\mathfrak{t}^\vee$로 옮긴 것이 $(\lambda, \mu)$입니다. 복소수 값을 갖는 형식이라 아직 길이나 각을 말하지는 못합니다.

## 증명

:::idea
동시 고유공간 분해에 $C_L(\mathfrak{t}) = \mathfrak{t}$를 넣으면 (1)이 나온다. 나머지는 킬링 형식의 불변성과 비퇴화에서 나온다. 특히 (6)은 두 쪽을 $\mathfrak{t}$의 모든 원소와 짝지어 비교한다.
:::

:::hint
(4)의 첫 문장: 그런 $h$는 $\mathfrak{t}$의 원소와도, 모든 근 공간의 원소와도 교환한다.
:::

:::hint
(6): $h \in \mathfrak{t}$에 대하여 $\operatorname{Kil}_L([x, y], h)$를 불변성으로 계산하고, $\operatorname{Kil}_L$이 $\mathfrak{t}$에서 비퇴화임을 쓴다.
:::

:::proof
"토랄의 (n)"은 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], "중심화의 (n)"은 [[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]], "형식의 (n)"은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (n)이다.

**1의 증명.** $L_0 = C_L(\mathfrak{t}) = \mathfrak{t}$이다(중심화의 (1)). 토랄의 (5)의 (i)에 의해 $L_\lambda \ne \{0_L\}$인 $\lambda$는 유한 개이고 $L$은 그 $L_\lambda$들의 내부 직합이다. 그 가운데 $0$이 아닌 것이 $\Phi$의 원소이다. $\mathfrak{t} = \{0_L\}$이면 $0$은 그 가운데 없지만, $\{0_L\}$을 항으로 더해도 내부 직합이다. 차원의 식은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (5)의 (ii)이다.

**2의 증명.** 첫 문장은 토랄의 (5)의 (ii)이다. $\alpha + \beta = 0$이면 $L_{\alpha + \beta} = \mathfrak{t}$이고, $\alpha + \beta \ne 0$이며 $\alpha + \beta \notin \Phi$이면 $L_{\alpha + \beta} = \{0_L\}$이다. $\alpha \in \Phi$이고 $x \in L_\alpha$라 하자. $\lambda \in \mathfrak{t}^\vee$이고 $y \in L_\lambda$이면 모든 정수 $k \ge 0$에서 $\operatorname{ad}(x)^k y \in L_{\lambda + k\alpha}$이다. $\alpha \ne 0$이므로 범함수 $\lambda + k\alpha$($k \ge 0$)는 서로 다르고, $L_\nu \ne \{0_L\}$인 $\nu \in \mathfrak{t}^\vee$는 유한 개, 이를테면 $N$개이다. 따라서 $0 \le k \le N$인 어떤 $k$에서 $L_{\lambda + k\alpha} = \{0_L\}$이고 $\operatorname{ad}(x)^N y = 0_L$이다. (1)에 의해 $L$의 원소는 이런 $y$들의 합이므로 $\operatorname{ad}(x)^N$은 영사상이다. $L_\alpha \ne \{0_L\}$이므로 $N \ge 1$이다.

**3의 증명.** (i)은 토랄의 (5)의 (iii)이다.

(ii) 모든 $y \in L_{-\alpha}$에서 $\operatorname{Kil}_L(x, y) = 0$이라 하자. $\mu \ne -\alpha$이면 (i)에 의해 $x$는 $L_\mu$의 모든 원소와 직교한다. (1)에 의해 $x$는 $L$ 전체와 직교하고, $\operatorname{Kil}_L$은 비퇴화이므로([[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)) $x = 0_L$이다. 이것은 가정에 어긋난다. $\operatorname{Kil}_L(x, y) \ne 0$이면 $y \ne 0_L$이므로 $L_{-\alpha} \ne \{0_L\}$이고 $-\alpha \in \Phi$이다.

(iii) $S = \operatorname{ad}(h) \circ \operatorname{ad}(h')$이라 하자. $S$는 $\mathfrak{t}$의 원소를 $0_L$로 보내고, $x \in L_\alpha$를 $\alpha(h)\alpha(h')x$로 보낸다. 따라서 (1)의 부분공간은 모두 $S$-불변이고, 체 위의 선형사상의 대각합의 (5)의 (ii)와 (3)의 (iii)에 의해 $\operatorname{tr} S$는 오른쪽의 합이다.

**4의 증명.** 모든 $\alpha \in \Phi$에서 $\alpha(h) = 0$이면 $h$는 모든 $L_\alpha$의 원소와 교환하고, $\mathfrak{t}$는 가환이므로 $\mathfrak{t}$의 원소와도 교환한다. (1)에 의해 $h \in Z(L)$이고, $L$은 반단순이므로 $Z(L) = \{0_L\}$이다([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (3)).

$\Phi$의 원소를 늘어놓은 열에서 일차독립이고 생성하는 부분공간이 같은 부분열 $\beta_1, \dots, \beta_m$을 고른다([[basis-over-a-field|체 위의 기저와 좌표]]의 (6)). $m = 0$이면 $\Phi$의 원소는 모두 $0$이어야 하므로 $\Phi = \emptyset$이고, 방금 보인 것에 의해 $\mathfrak{t} = \{0_L\}$이며 빈 열이 $\mathfrak{t}^\vee = \{0\}$의 기저이다. $m \ge 1$이라 하자. $h \in \mathfrak{t}$를 $(\beta_1(h), \dots, \beta_m(h))$로 보내는 선형사상 $\mathfrak{t} \to \mathbb{C}^m$을 $R$라 하자. $h \in \operatorname{Ker} R$이면 모든 $\alpha \in \Phi$가 $\beta_j$들의 일차결합이므로 $\alpha(h) = 0$이고, 방금 보인 것에 의해 $h = 0_L$이다. 곧 $R$는 단사이고 $\dim_{\mathbb{C}} \mathfrak{t} \le m$이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (5)). 한편 $\beta_1, \dots, \beta_m$은 $\mathfrak{t}^\vee$의 일차독립인 열이므로 $m \le \dim_{\mathbb{C}} \mathfrak{t}^\vee = \dim_{\mathbb{C}} \mathfrak{t}$이다(쌍대공간과 쌍대기저의 (3)). 따라서 $m = \dim_{\mathbb{C}} \mathfrak{t}^\vee$이고, 길이가 차원과 같은 일차독립인 열은 기저이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)).

$\Phi = \emptyset$이면 $\mathfrak{t} = \{0_L\}$이고 (1)에 의해 $L = \mathfrak{t} = \{0_L\}$이다. $L = \{0_L\}$이면 $\Phi = \emptyset$이다.

**5의 증명.** $\operatorname{Kil}_L$을 $\mathfrak{t}$로 제한한 것은 비퇴화이다(중심화의 (2)). 형식의 (1)의 (iii)에 의해 $t_\lambda$가 정확히 하나 있다. 하나뿐이라는 것에서 $t_{\lambda + \mu} = t_\lambda + t_\mu$이고 $t_{c\lambda} = c\,t_\lambda$이므로 $\lambda$를 $t_\lambda$로 보내는 함수는 선형이다. $t_\lambda = 0_L$이면 $\lambda = 0$이므로 단사이고, $\dim_{\mathbb{C}} \mathfrak{t}^\vee = \dim_{\mathbb{C}} \mathfrak{t}$이므로 동형사상이다(체 위의 선형사상과 핵의 (6)).

$t_\lambda$의 정의에 $h = t_\mu$를 넣으면 $\lambda(t_\mu) = \operatorname{Kil}_L(t_\lambda, t_\mu) = (\lambda, \mu)$이다. $\operatorname{Kil}_L$이 대칭이므로 $(\lambda, \mu) = (\mu, \lambda) = \mu(t_\lambda)$이다. 쌍선형인 것은 $\lambda$를 $t_\lambda$로 보내는 함수가 선형이기 때문이다. 모든 $\mu$에서 $(\lambda, \mu) = 0$이면, $t_\mu$가 $\mathfrak{t}$의 모든 원소가 되므로 $\lambda$의 모든 값이 $0$이고 $\lambda = 0$이다. 마지막 문장은 (4)의 기저를 동형사상으로 옮긴 것이다.

**6의 증명.** (2)에 의해 $[x, y] \in \mathfrak{t}$이다. $h \in \mathfrak{t}$이면 형식의 (2)의 불변성에 의해
$$
\begin{aligned}
&\operatorname{Kil}_L(h, [x, y]) \\
&\quad = \operatorname{Kil}_L([h, x], y) \\
&\quad = \alpha(h) \operatorname{Kil}_L(x, y) \\
&\quad = \operatorname{Kil}_L(h, \operatorname{Kil}_L(x, y)\, t_\alpha)
\end{aligned}
$$
이다. 따라서 $[x, y] - \operatorname{Kil}_L(x, y)\, t_\alpha$는 $\mathfrak{t}$의 원소이고 $\mathfrak{t}$의 모든 원소와 직교하므로 $0_L$이다. (3)의 (ii)에 의해 $\operatorname{Kil}_L(x, y) \ne 0$인 $x \in L_\alpha$, $y \in L_{-\alpha}$가 있으므로 $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(t_\alpha)$이다. $\alpha \ne 0$이므로 $t_\alpha \ne 0_L$이다.

**7의 증명.** $L'$은 유한차원 반단순 리 대수이다(리 대수의 근기와 반단순 리 대수의 (5)). $\mathfrak{t}'$이 극대 토랄이라는 것과 $\varphi(L_\lambda) = L'_{\lambda'}$은 토랄의 (7)이다. $\lambda$를 $\lambda'$으로 보내는 함수는 벡터공간의 동형사상 $\mathfrak{t}^\vee \to (\mathfrak{t}')^\vee$이므로 근의 집합에 관한 말이 나온다. 형식의 (6)에 의해 $h \in \mathfrak{t}$이면
$$
\begin{aligned}
&\operatorname{Kil}_{L'}(\varphi(t_\lambda), \varphi(h)) \\
&\quad = \operatorname{Kil}_L(t_\lambda, h) \\
&\quad = \lambda(h) = \lambda'(\varphi(h))
\end{aligned}
$$
이고, $t_{\lambda'}$은 하나뿐이므로 $\varphi(t_\lambda) = t_{\lambda'}$이다. 다시 형식의 (6)에 의해 $(\lambda', \mu') = (\lambda, \mu)$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 근]
$H$, $X$, $Y$는 [[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)의 기저이고 $\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(H)$입니다. $\alpha(H) = 2$인 범함수 $\alpha$에 대하여 $L_\alpha = \operatorname{span}_{\mathbb{C}}(X)$, $L_{-\alpha} = \operatorname{span}_{\mathbb{C}}(Y)$이고 $\Phi = \{\alpha, -\alpha\}$입니다. $\operatorname{Kil}(H, H) = 8$이므로 $t_\alpha = \tfrac{1}{4}H$이고 $(\alpha, \alpha) = \alpha(t_\alpha) = \tfrac{1}{2}$입니다. $\operatorname{Kil}(X, Y) = 4$이므로 (6)은 $[X, Y] = 4 \cdot \tfrac{1}{4}H = H$라고 말합니다.
:::

:::example[대각합이 0인 3차 행렬의 근]
$L = \mathfrak{sl}_3(\mathbb{C})$이고 $\mathfrak{t}$가 그 대각행렬 전체라 합시다. $L$은 반단순이고([[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (5)), $\mathfrak{t}$는 $C_L(\mathfrak{t}) = \mathfrak{t}$인 토랄 부분대수이므로 극대입니다. $\varepsilon_i(\operatorname{diag}(h_1, h_2, h_3)) = h_i$로 두면 $[h, E_{i,j}] = (\varepsilon_i - \varepsilon_j)(h)E_{i,j}$입니다. 근은 $i \ne j$인 $\varepsilon_i - \varepsilon_j$ 여섯 개이고 근 공간은 $\operatorname{span}_{\mathbb{C}}(E_{i,j})$이며, 차원의 식은 $8 = 2 + 6$입니다.

$\operatorname{Kil}(A, B) = 6 \operatorname{tr}(AB)$이므로 $\alpha = \varepsilon_1 - \varepsilon_2$에 대하여 $t_\alpha = \tfrac{1}{6}\operatorname{diag}(1, -1, 0)$이고 $(\alpha, \alpha) = \tfrac{1}{3}$입니다. $\beta = \varepsilon_2 - \varepsilon_3$이면 $(\alpha, \beta) = \beta(t_\alpha) = -\tfrac{1}{6}$입니다. $\alpha + \beta = \varepsilon_1 - \varepsilon_3$은 근이고 $[E_{1,2}, E_{2,3}] = E_{1,3}$입니다. $\alpha - \beta = \varepsilon_1 - 2\varepsilon_2 + \varepsilon_3$은 근이 아니고, 과연 $[E_{1,2}, E_{3,2}] = 0$입니다.
:::

:::example[두 아이디얼의 직합]
$L$이 $\mathfrak{sl}_2(\mathbb{C})$ 두 개의 [[direct-sum-of-lie-algebras|직합]]이면 원소는 쌍 $(A, B)$이고 괄호는 성분마다 계산합니다. $L$은 반단순입니다(리 대수의 근기와 반단순 리 대수의 (6)). $\mathfrak{t} = \{(aH, bH) : a, b \in \mathbb{C}\}$는 자기 자신을 중심화하는 토랄 부분대수입니다. $\alpha(aH, bH) = 2a$, $\beta(aH, bH) = 2b$로 두면 $\Phi = \{\alpha, -\alpha, \beta, -\beta\}$입니다. $\alpha + \beta$는 $0$도 근도 아니므로 (2)에 의해 $[L_\alpha, L_\beta] = \{0\}$이고, $(\alpha, \beta) = 0$입니다.
:::

:::counterexample[반단순이 아니면 근의 부호가 짝을 이루지 않는다]
$L = \mathfrak{b}$가 $2 \times 2$ 위삼각행렬 가운데 대각합이 $0$인 것 전체, 곧 $\operatorname{span}_{\mathbb{C}}(H, X)$라 합시다. $\operatorname{span}_{\mathbb{C}}(H)$는 $L$의 토랄 부분대수이고 자기 자신을 중심화합니다. 동시 고유공간은 $\operatorname{span}_{\mathbb{C}}(H)$와, 고윳값 $2$의 $\operatorname{span}_{\mathbb{C}}(X)$뿐이고 고윳값 $-2$의 것은 없습니다. $\operatorname{Kil}_L(X, H) = \operatorname{Kil}_L(X, X) = 0$이므로 킬링 형식이 비퇴화가 아니고, (3)의 (ii)의 증명이 여기서 멈춥니다.
:::

## 확인 질문

:::check[$\alpha, \beta \in \Phi$이고 $\alpha + \beta \ne 0$일 때 $x \in L_\alpha$, $y \in L_\beta$의 $\operatorname{Kil}_L(x, y)$는 얼마인가?]
(3)의 (i)에 의해 $0$입니다. 특히 $\beta = \alpha$로 두면 $\alpha + \alpha \ne 0$이므로 $\operatorname{Kil}_L(x, x) = 0$입니다. $x \ne 0_L$이어도 그렇습니다.
:::

:::check[$\dim_{\mathbb{C}} \mathfrak{t} = 2$이고 근이 $\alpha$, $-\alpha$ 둘뿐일 수 있는가?]
없습니다. (4)에 의해 근 가운데에서 $\mathfrak{t}^\vee$의 기저를 고를 수 있어야 하는데, $\alpha$와 $-\alpha$가 생성하는 부분공간은 $1$차원입니다. 이 경우라면 $\alpha(h) = 0$인 $h \ne 0_L$이 $\mathfrak{t}$에 있고, 그 $h$는 $L$의 중심에 듭니다.
:::
