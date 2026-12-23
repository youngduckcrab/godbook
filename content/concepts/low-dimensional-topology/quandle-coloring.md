---
title: 퀀들 색칠
title_en: Quandle Colorings
aliases: [Q-색칠, 퀀들로 색칠하기, 켤레 퀀들 색칠, 알렉산더 퀀들 색칠, quandle coloring, coloring by a quandle]
kind: theorem
field: low-dimensional-topology
msc: ["57K12", "57K10"]
level: undergrad
summary: 다이어그램의 변마다 퀀들의 원소를 붙인다. 위로 지날 때는 색이 그대로이고, 양의 교차점을 아래로 지날 때는 색이 위 가닥의 색과 셈한 것으로 바뀌며, 음의 교차점에서는 그 역연산으로 바뀐다. 폭스 색칠은 이면체 퀀들의 색칠이고, 군과 가군의 색칠도 같은 규칙의 경우이다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, integers-modulo-n, group, number-groups, field, module, number-of-functions, orbits-of-a-permutation, transposition-changes-orbit-count, link-diagram, link-diagram-examples, mirror-reverse-crossing-change, fox-coloring, quandle]
proof: full
sources:
  - ref: carter-quandle-ideas
    loc: "Definition 2.3, p. 8; Fig. 3, p. 9"
    checked: original
    note: "출처는 위로 지나는 호의 법선 방향으로 규칙을 정한다. 법선은 호의 접선과 짝지어 평면의 방향과 맞도록 고르고, 법선이 아래로 지나는 호 α 에서 γ 쪽을 가리키면 C(γ) = C(α) ◁ C(β) 이다. 양의 교차점에서는 α 가 들어오는 쪽이고 음의 교차점에서는 γ 가 들어오는 쪽이므로, 이 항목의 (아래 가닥)의 두 등식이 된다. 그림 Fig. 3 에서 확인했다. 출처는 호에 색을 붙이고 이 항목은 변에 붙인다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5"
    checked: original
    note: "출처는 가우스 다이어그램의 원을 화살의 머리에서만 끊은 호마다 생성원을 두고, 부호가 ε 인 화살마다 관계 c = a^{-ε}ba^{ε} 를 준다. a 는 화살의 꼬리가 놓인 호, b 는 머리에서 끝나는 호, c 는 머리에서 시작하는 호이다. (6)의 등식이 이 관계와 같은 꼴이다. 출처는 같은 자리에서 관계를 퀀들의 관계로 바꾸면 가상 매듭의 퀀들이 된다고 적는다. 평면에 그릴 수 없는 자료까지 한 규칙으로 다루는 것은 출처의 방식이다."
  - ref: przytycki-trieste-look
    loc: "2절 끝의 'second generalization' 문단과 Fig. 2.13, p. 33"
    checked: original
    note: "출처는 가역원 t 가 있는 환의 원소로 색칠하는 규칙 c = (1 − t)a + tb 를 적고 Alexander-Burau-Fox 색칠이라 부른다. 출처의 a 는 위 가닥의 색이다. (7)의 식과 같은 꼴이다."
  - ref: przytycki-3-coloring
    loc: "Definition 3.7, p. 17; Lemma 3.10, p. 18; Corollary 3.15 (i), p. 21"
    checked: original
    note: "Definition 3.7 은 호마다 생성원을 두고 교차점의 부호에 따라 관계 x_i^{-1}x_jx_ix_k^{-1} 또는 x_ix_jx_i^{-1}x_k^{-1} 을 주는 군이다. x_i 는 위 가닥이고, (6)의 등식과 같은 꼴이다. Lemma 3.10 은 이런 군에서 이면체군으로 가는 준동형과 n-색칠을 잇는다. Corollary 3.15 (i)의 관계 (1 − t^ε)y_i + t^ε y_k − y_j = 0 은 (7)의 식과 같은 꼴이다. ε 은 교차점의 부호이고 y_i 는 위 가닥이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$, 부호 $\varepsilon_c$, 변의 집합 $E_D$, 성분의 수는 그 항목의 것이고, 통과 $q$로 들어오는 변은 $\nu^{-1}(q)$, 나가는 변은 $q$이다. $(Q, \triangleleft)$가 [[quandle|퀀들]]이고 $\triangleleft^{-}$가 그 역연산이라 하자.

**퀀들 색칠.** 함수 $\lambda : E_D \to Q$가 모든 교차점 $c \in C$에서 다음 두 조건을 만족하면 $\lambda$를 $D$의 **$Q$-색칠**($Q$-coloring)이라 한다.

- (위 가닥) $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$
- (아래 가닥) $\varepsilon_c = 1$이면 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)$이고, $\varepsilon_c = -1$이면 $\lambda(\nu^{-1}(c_u)) = \lambda(c_u) \triangleleft \lambda(c_o)$이다.

$\varepsilon_c = -1$일 때의 조건은 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft^{-} \lambda(c_o)$와 같다. 곧 아래로 지나는 끈의 새 색은, 양의 교차점에서는 $\triangleleft$로, 음의 교차점에서는 $\triangleleft^{-}$로 위 가닥의 색과 셈한 것이다. $D$의 $Q$-색칠 전체의 집합을 $\operatorname{QC}_Q(D)$로 쓴다.

다음이 성립한다.

1. (상수 색칠) $q \in Q$이면 모든 변의 색이 $q$인 함수는 $Q$-색칠이다. 이것을 색 $q$의 **상수 색칠**이라 한다. $E_D$는 공집합이 아니므로 $q$가 다르면 상수 색칠도 다르다. $Q$가 유한집합이면 $\operatorname{QC}_Q(D)$도 유한집합이고 $|\operatorname{QC}_Q(D)| \ge |Q|$이다.
2. (준동형으로 옮기기) $h : Q \to Q'$이 퀀들 준동형이고 $\lambda$가 $D$의 $Q$-색칠이면 $h \circ \lambda$는 $D$의 $Q'$-색칠이다.
3. (교차점이 없을 때, 원소가 하나일 때) $C = \emptyset$이면 $E_D$에서 $Q$로의 모든 함수가 $Q$-색칠이고, $Q$가 유한집합이면 $|\operatorname{QC}_Q(D)| = |Q|^k$이다. $Q$의 원소가 하나이면 $|\operatorname{QC}_Q(D)| = 1$이다.
4. (폭스 색칠) $n$이 자연수이면 $D$의 $\operatorname{Di}(\mathbb{Z}_n)$-색칠은 정확히 $D$의 [[fox-coloring|n-색칠]]이다. 곧 $\operatorname{QC}_{\operatorname{Di}(\mathbb{Z}_n)}(D) = \operatorname{Fox}_n(D)$이다. 더 일반으로 $A$가 덧셈 표기로 쓰는 아벨군이면 $\operatorname{Di}(A)$-색칠의 (아래 가닥)의 조건은 부호와 상관없이 $\lambda(\nu^{-1}(c_u)) + \lambda(c_u) = 2\lambda(c_o)$이다.
5. (자명한 퀀들) $Q$가 자명한 퀀들이면 $\lambda : E_D \to Q$가 $Q$-색칠인 것은 정확히 $\lambda$가 성분마다 한 색일 때이다. $Q$가 유한집합이고 $D$의 성분의 수가 $\ell$이면 $|\operatorname{QC}_Q(D)| = |Q|^{\ell}$이다.
6. (켤레 퀀들) $G$가 군이고 $Q = \operatorname{Conj}(G)$이면 (아래 가닥)의 조건은
   $$
   \begin{aligned}
   &\lambda(c_u) \\
   &= \lambda(c_o)^{-\varepsilon_c}\, \lambda(\nu^{-1}(c_u))\, \lambda(c_o)^{\varepsilon_c}
   \end{aligned}
   $$
   이다.
7. (알렉산더 퀀들) $Q = \operatorname{Alex}_t(M)$이면 (아래 가닥)의 조건은 $\varepsilon_c = 1$일 때 $\lambda(c_u) = t\lambda(\nu^{-1}(c_u)) + (1 - t)\lambda(c_o)$이고, $\varepsilon_c = -1$일 때 $\lambda(\nu^{-1}(c_u)) = t\lambda(c_u) + (1 - t)\lambda(c_o)$이다.
8. (거울상과 뒤집기) $Q^{-} = (Q, \triangleleft^{-})$라 하자. [[mirror-reverse-crossing-change|거울상]] $D^-$에서 $\operatorname{QC}_Q(D^-) = \operatorname{QC}_{Q^{-}}(D)$이다. 뒤집은 다이어그램 $D^{\mathsf r}$에서는, $\lambda \in \operatorname{QC}_{Q^{-}}(D)$에 통과 $p$에서 값이 $\lambda(\nu^{-1}(p))$이고 $1 \le i \le k$에서 $(i, w)$의 값이 $\lambda(i, w)$인 함수를 대응시키면 $\operatorname{QC}_{Q^{-}}(D)$에서 $\operatorname{QC}_Q(D^{\mathsf r})$로의 전단사이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The passes $c_o$, $c_u$, the signs $\varepsilon_c$, the set of edges $E_D$ and the number of components are as in that entry; the edge entering the pass $q$ is $\nu^{-1}(q)$ and the edge leaving it is $q$. Let $(Q, \triangleleft)$ be a quandle with inverse operation $\triangleleft^{-}$.

**Quandle colorings.** If a function $\lambda : E_D \to Q$ satisfies the following two conditions at every crossing $c \in C$, then $\lambda$ is called a **$Q$-coloring** of $D$.

- (Over strand) $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$
- (Under strand) If $\varepsilon_c = 1$, then $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)$; if $\varepsilon_c = -1$, then $\lambda(\nu^{-1}(c_u)) = \lambda(c_u) \triangleleft \lambda(c_o)$.

For $\varepsilon_c = -1$ the condition is the same as $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft^{-} \lambda(c_o)$. That is, the new color of the strand passing under is obtained from the color of the over strand by $\triangleleft$ at a positive crossing and by $\triangleleft^{-}$ at a negative crossing. The set of all $Q$-colorings of $D$ is written $\operatorname{QC}_Q(D)$.

The following hold.

1. (Constant colorings) If $q \in Q$, the function giving the color $q$ to every edge is a $Q$-coloring. It is called the **constant coloring** of color $q$. Since $E_D$ is not empty, different $q$ give different constant colorings. If $Q$ is a finite set, then $\operatorname{QC}_Q(D)$ is also a finite set and $|\operatorname{QC}_Q(D)| \ge |Q|$.
2. (Transport by homomorphisms) If $h : Q \to Q'$ is a quandle homomorphism and $\lambda$ is a $Q$-coloring of $D$, then $h \circ \lambda$ is a $Q'$-coloring of $D$.
3. (No crossings, one element) If $C = \emptyset$, then every function from $E_D$ to $Q$ is a $Q$-coloring, and if $Q$ is a finite set then $|\operatorname{QC}_Q(D)| = |Q|^k$. If $Q$ has one element, then $|\operatorname{QC}_Q(D)| = 1$.
4. (Fox colorings) If $n$ is a natural number, the $\operatorname{Di}(\mathbb{Z}_n)$-colorings of $D$ are exactly the $n$-colorings of $D$. That is, $\operatorname{QC}_{\operatorname{Di}(\mathbb{Z}_n)}(D) = \operatorname{Fox}_n(D)$. More generally, if $A$ is an abelian group written additively, the (under strand) condition for $\operatorname{Di}(A)$-colorings is $\lambda(\nu^{-1}(c_u)) + \lambda(c_u) = 2\lambda(c_o)$, whatever the sign.
5. (Trivial quandles) If $Q$ is a trivial quandle, then $\lambda : E_D \to Q$ is a $Q$-coloring exactly when $\lambda$ has one color on each component. If $Q$ is a finite set and $D$ has $\ell$ components, then $|\operatorname{QC}_Q(D)| = |Q|^{\ell}$.
6. (Conjugation quandles) If $G$ is a group and $Q = \operatorname{Conj}(G)$, then the (under strand) condition is
   $$
   \begin{aligned}
   &\lambda(c_u) \\
   &= \lambda(c_o)^{-\varepsilon_c}\, \lambda(\nu^{-1}(c_u))\, \lambda(c_o)^{\varepsilon_c}.
   \end{aligned}
   $$
7. (Alexander quandles) If $Q = \operatorname{Alex}_t(M)$, then the (under strand) condition is $\lambda(c_u) = t\lambda(\nu^{-1}(c_u)) + (1 - t)\lambda(c_o)$ when $\varepsilon_c = 1$, and $\lambda(\nu^{-1}(c_u)) = t\lambda(c_u) + (1 - t)\lambda(c_o)$ when $\varepsilon_c = -1$.
8. (Mirror image and reverse) Let $Q^{-} = (Q, \triangleleft^{-})$. For the mirror image $D^-$ we have $\operatorname{QC}_Q(D^-) = \operatorname{QC}_{Q^{-}}(D)$. For the reverse $D^{\mathsf r}$, assigning to $\lambda \in \operatorname{QC}_{Q^{-}}(D)$ the function whose value at a pass $p$ is $\lambda(\nu^{-1}(p))$ and whose value at $(i, w)$ is $\lambda(i, w)$ for $1 \le i \le k$ is a bijection from $\operatorname{QC}_{Q^{-}}(D)$ to $\operatorname{QC}_Q(D^{\mathsf r})$.
:::

## 직관

폭스 색칠에서는 색이 수였고, 밑을 지날 때 색 $a$가 $2b - a$로 바뀌었습니다. 이제 색을 퀀들의 원소로, $2b - a$를 $a \triangleleft b$로 바꿉니다. 색이 될 수 있는 것이 훨씬 많아집니다. 군의 원소로 칠하면 색이 켤레로 바뀌고, 가군의 원소로 칠하면 두 색의 일차결합으로 바뀝니다.

대신 폭스 색칠에서는 신경 쓰지 않아도 되던 것 하나가 생깁니다. $2b - a$는 두 번 하면 제자리로 돌아오지만 $a \triangleleft b$는 그렇지 않을 수 있습니다. 그러므로 들어가는 쪽에서 나오는 쪽으로 셈할지 그 반대로 셈할지를 정해야 하고, 그것을 교차점의 부호가 정합니다. 위 가닥을 따라 걸으면서 보면 부호가 양이든 음이든 한쪽에서 다른 쪽으로 건너갈 때 늘 $\triangleleft$를 합니다. 부호는 아래로 지나는 끈이 어느 쪽에서 건너오는지를 말해 줍니다.

(2)는 색을 다른 색으로 바꾸는 표가 규칙을 지키면 칠한 그림을 통째로 옮겨도 된다는 말입니다. 간단해 보이지만 뒤에서 색칠의 개수보다 많은 것을 말하게 해 주는 성질입니다.

## 증명

:::idea
모두 정의의 두 조건에 연산의 식을 대입해 확인한다.
:::

:::hint
(8)에서는 거울상에서 부호가 바뀌는 것과 연산을 역연산으로 바꾸는 것이 같은 일이 된다는 것을 등식으로 적어 보세요. 뒤집기에서는 들어오는 변과 나가는 변이 바뀝니다.
:::

:::proof
먼저 $\varepsilon_c = -1$일 때의 두 조건이 같다는 것은 $\triangleleft^{-}$의 정의이다. $\lambda(c_u) \triangleleft \lambda(c_o) = \lambda(\nu^{-1}(c_u))$인 것과 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft^{-} \lambda(c_o)$인 것은 같은 말이다.

**(1)** 퀀들의 (제자리)에 의해 $q = q \triangleleft q$이므로 두 조건이 성립한다. [[link-diagram|연환 다이어그램]]의 1에 의해 $|E_D| = 2|C| + k \ge 1$이다. $Q$가 유한집합이면 $E_D$에서 $Q$로의 함수 전체가 [[number-of-functions|함수의 개수]]의 3에 의해 유한집합이고, 상수 색칠이 $|Q|$개 있다.

**(2)** (위 가닥)의 양변에 $h$를 적용하면 $h \circ \lambda$의 (위 가닥)이다. $\varepsilon_c = 1$이면
$$
\begin{aligned}
&h(\lambda(c_u)) \\
&\quad = h\bigl(\lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)\bigr) \\
&\quad = h(\lambda(\nu^{-1}(c_u))) \triangleleft' h(\lambda(c_o))
\end{aligned}
$$
이다. $\varepsilon_c = -1$이면 $c_u$와 $\nu^{-1}(c_u)$의 자리를 바꾼 같은 계산이다.

**(3)** $C = \emptyset$이면 조건이 없고 $|E_D| = k$이므로 함수의 개수의 3을 쓴다. $Q$의 원소가 하나이면 $E_D$에서 $Q$로의 함수가 하나뿐이고, (1)에 의해 그것은 색칠이다.

**(4)** $a \triangleleft b = 2b - a$이므로, $\varepsilon_c = 1$일 때의 조건은 $\lambda(c_u) = 2\lambda(c_o) - \lambda(\nu^{-1}(c_u))$이고 $\varepsilon_c = -1$일 때의 조건은 $\lambda(\nu^{-1}(c_u)) = 2\lambda(c_o) - \lambda(c_u)$이다. 둘 다 $\lambda(\nu^{-1}(c_u)) + \lambda(c_u) = 2\lambda(c_o)$와 같다. $A = \mathbb{Z}_n$이면 이것은 $n$-색칠의 (아래 가닥)이고, (위 가닥)은 두 정의에서 같다.

**(5)** $a \triangleleft b = a$이므로 (아래 가닥)의 조건은 부호와 상관없이 $\lambda(c_u) = \lambda(\nu^{-1}(c_u))$이다. (위 가닥)과 합치면 모든 통과 $p$에서 $\lambda(\nu^{-1}(p)) = \lambda(p)$, 곧 $\lambda$가 $\nu$의 [[orbits-of-a-permutation|궤도]]마다 한 값을 갖는다는 조건이다. 교차점 없는 원에는 조건이 없으므로, $Q$-색칠은 성분마다 $Q$의 원소를 하나씩 정하는 함수와 하나씩 대응한다. 유한집합이면 함수의 개수의 3에 의해 $|Q|^{\ell}$개이다.

**(6)** $a \triangleleft b = b^{-1}ab$이고 [[quandle|퀀들]]의 4에 의해 $a \triangleleft^{-} b = bab^{-1}$이므로, 두 경우가 식의 $\varepsilon_c = 1$과 $\varepsilon_c = -1$이다.

**(7)** 정의에 $a \triangleleft b = ta + (1 - t)b$를 대입한 것이다.

**(8)** 퀀들의 1의 (iii)에 의해 $Q^{-}$는 퀀들이고 그 역연산은 $\triangleleft$이다. (위 가닥)은 두 쪽이 같다. $\varepsilon_c = 1$이면 $c$는 $D^-$에서 음의 교차점이다. $D^-$의 $Q$-색칠의 조건은 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft^{-} \lambda(c_o)$이고, 이것은 $D$의 $Q^{-}$-색칠의 조건이다. $\varepsilon_c = -1$이면 $c$는 $D^-$에서 양의 교차점이다. $D^-$의 $Q$-색칠의 조건은 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)$이다. $D$의 $Q^{-}$-색칠의 조건은 $\lambda(\nu^{-1}(c_u)) = \lambda(c_u) \triangleleft^{-} \lambda(c_o)$이고, 둘은 같다.

$D^{\mathsf r}$에서 통과 $q$로 들어오는 변은 $\nu(q)$이고 나가는 변은 $q$이다. $\lambda \in \operatorname{QC}_{Q^{-}}(D)$에 대응하는 함수를 $\lambda'$이라 하면 $\lambda'(\nu(q)) = \lambda(q)$이고 $\lambda'(q) = \lambda(\nu^{-1}(q))$이다. $q = c_o$에서는 $\lambda$의 두 값이 같으므로 (위 가닥)이 성립하고 $\lambda'(c_o) = \lambda(c_o)$이다. $\varepsilon_c = 1$이면 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft^{-} \lambda(c_o)$, 곧 $\lambda(\nu^{-1}(c_u)) = \lambda(c_u) \triangleleft \lambda(c_o)$이고, 이것을 $\lambda'$으로 적으면
$$
\lambda'(c_u) = \lambda'(\nu(c_u)) \triangleleft \lambda'(c_o)
$$
이다. 이것은 $D^{\mathsf r}$에서 양의 교차점 $c$의 조건이다. $\varepsilon_c = -1$이면 $\lambda(\nu^{-1}(c_u)) = \lambda(c_u) \triangleleft^{-} \lambda(c_o)$, 곧 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)$이고, $\lambda'$으로 적으면 $\lambda'(\nu(c_u)) = \lambda'(c_u) \triangleleft \lambda'(c_o)$이다. 이것은 음의 교차점의 조건이다. 거꾸로 가는 대응은 $\mu$에 통과 $p$에서 값이 $\mu(\nu(p))$이고 교차점 없는 원에서 $\mu$와 같은 함수를 대응시키는 것이다. 위의 조건들이 모두 서로 같은 말로 바뀌었으므로 이 대응도 색칠을 색칠로 보낸다.
:::

## 예시와 반례

:::example[가상 세잎매듭은 어떤 퀀들로도 한 색뿐이다]
[[link-diagram-examples|가상 세잎매듭]]의 코드는 O1+ O2+ U1+ U2+입니다. $Q$가 아무 퀀들이고 $\lambda$가 $Q$-색칠이라 합시다. 변 $1_o$의 색을 $a$라 하면 $2_o$의 (위 가닥)에서 변 $2_o$의 색도 $a$입니다. 변 $2_o$는 $1_u$로 들어가고 위 가닥 $1_o$의 색은 $a$이므로, 나오는 변 $1_u$의 색은 $a \triangleleft a = a$입니다. 이 변은 $2_u$로 들어가고 위 가닥 $2_o$의 색이 $a$이므로 변 $2_u$의 색도 $a$입니다. 네 변이 모두 $a$입니다. 따라서 색칠의 개수만으로는 가상 세잎매듭과 $\bigcirc$를 가르지 못합니다.
:::

:::example[원소가 셋인 퀀들로 칠한 두 연환]
$Q = \{x, y, z\}$에서 $z$만 $x$와 $y$를 맞바꾸는 퀀들을 씁시다. 곧 $x \triangleleft z = y$, $y \triangleleft z = x$이고 나머지는 $a \triangleleft b = a$입니다(퀀들 항목의 예시 '원소가 셋인 다른 퀀들').

호프 연환 (O1+ U2+)(O2+ U1+)에서 첫 성분의 색은 $1_o$에서 바뀌지 않으므로 변 $2_u$와 $1_o$의 색이 같습니다. 그것을 $a$라 하고, 둘째 성분의 변 $1_u$와 $2_o$의 색을 $b$라 합시다. 조건은 $a = a \triangleleft b$이고 $b = b \triangleleft a$입니다. 색의 쌍 $(a, b)$ 아홉 개에서 $(x, z)$, $(y, z)$, $(z, x)$, $(z, y)$가 빠지므로 색칠은 $5$개입니다.

가상 호프 연환 (O1+)(U1+)에서 변 $1_o$의 색을 $a$, 변 $1_u$의 색을 $b$라 하면 조건은 $b = b \triangleleft a$ 하나입니다. $(z, x)$와 $(z, y)$만 빠지므로 색칠은 $7$개입니다. 두 연환은 성분의 수가 같은데 색칠의 개수가 다릅니다.
:::

:::counterexample[음의 교차점에서 방향을 바꾸지 않으면]
(아래 가닥)에서 부호를 보지 않고 늘 $\lambda(c_u) = \lambda(\nu^{-1}(c_u)) \triangleleft \lambda(c_o)$로 정한다고 합시다. 다이어그램 (O1+ O2−)(U1+ U2−)는 R2로 $\bigcirc\bigcirc$가 됩니다. 위 성분의 색이 $b$이고 변 $2_u$의 색이 $a$이면, 변 $1_u$의 색은 $a \triangleleft b$이고 변 $2_u$의 색은 $(a \triangleleft b) \triangleleft b$여야 합니다. $\operatorname{Alex}_{[2]}(\mathbb{Z}_5)$에서 $b = [0]$이면 $(a \triangleleft b) \triangleleft b = 4a$이고, $4a = a$인 $a$는 $[0]$뿐입니다. 그러므로 $a = [1]$, $b = [0]$으로는 칠할 수 없습니다. $\bigcirc\bigcirc$에서는 두 원을 아무 색으로나 칠할 수 있으므로 색칠의 개수가 움직임에서 바뀌어 버립니다.
:::

## 확인 질문

:::check[군의 원소로 칠하기]
$G$가 군이고 $\lambda$가 호프 연환 (O1+ U2+)(O2+ U1+)의 $\operatorname{Conj}(G)$-색칠입니다. 두 성분의 색 $a$, $b$는 어떤 조건을 만족하나요? $G = S_3$이면 이런 색칠은 몇 개인가요?

**답.** $a = b^{-1}ab$이고 $b = a^{-1}ba$입니다. 둘 다 $ab = ba$라는 말입니다. 그러므로 색칠은 교환되는 쌍 $(a, b)$와 하나씩 대응합니다. $S_3$에서는 $a$가 항등원이면 $b$가 $6$개, $a$가 호환이면 $b$가 항등원과 $a$의 $2$개, $a$가 길이 $3$인 순환치환이면 $b$가 항등원과 두 순환치환의 $3$개이므로 $6 + 3 \cdot 2 + 2 \cdot 3 = 18$개입니다.
:::

:::check[한 색만 써도 되는 까닭]
퀀들의 조건 가운데 (제자리)를 뺀 연산으로 색칠을 정하면 (1)은 어떻게 되나요?

**답.** $q \triangleleft q \ne q$인 $q$가 있으면, 교차점이 있는 다이어그램에서 모든 변의 색이 $q$인 함수는 (아래 가닥)을 만족하지 않습니다. 곧 색 $q$의 상수 색칠이 없습니다. (1)의 증명이 쓰는 것은 (제자리) 하나입니다.
:::

:::check[이면체 퀀들과 거울상]
(8)에서 $Q = \operatorname{Di}(\mathbb{Z}_n)$이면 무엇을 알 수 있나요?

**답.** $\operatorname{Di}(\mathbb{Z}_n)$에서는 $\triangleleft^{-}$와 $\triangleleft$가 같으므로 $Q^{-} = Q$이고, $\operatorname{QC}_Q(D^-) = \operatorname{QC}_Q(D)$입니다. 폭스 n-색칠 항목의 (6)에서 본 것입니다.
:::
