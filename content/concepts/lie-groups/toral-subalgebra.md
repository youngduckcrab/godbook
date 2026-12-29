---
title: 토랄 부분대수와 극대 토랄 부분대수
title_en: Toral and Maximal Toral Subalgebras
aliases: [토랄 부분 리 대수, 극대 토랄, 토랄 부분대수의 동시 고유공간, toral subalgebra, maximal toral subalgebra]
kind: definition
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 모든 원소가 ad-대각화 가능인 부분 리 대수를 토랄 부분대수라 정의하고, 토랄 부분대수가 언제나 가환이라는 것, 극대인 것이 있다는 것, 토랄 부분대수마다 리 대수가 동시 고유공간으로 나뉘고 괄호와 킬링 형식이 그 나눔에 맞는다는 것을 보인다.
requires: [dimension-over-a-field, span-and-independence-over-a-field, basis-extension-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, internal-direct-sum-of-submodules, dual-space, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, homomorphism-theorems-for-lie-algebras, solvable-lie-algebra, nilpotent-lie-algebra, engel-theorem, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, commuting-diagonalizable-maps-over-c, derivations-and-jordan-decomposition-in-semisimple-lie-algebras]
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.1 Semisimple elements, Definition 19.2, Corollary 19.4, p.94; 19.2 Toral subalgebras, Definition 19.5 와 각주 11, Proposition 19.6 과 그 증명, p.95; 19.3 Cartan subalgebras, Example 19.9, Theorem 19.10 의 증명의 첫 부분, p.95"
    checked: original
    note: "출처 Definition 19.5 는 가환이라는 것을 정의에 넣고, 각주 11 에서 원소가 모두 반단순인 유한차원 리 대수는 저절로 가환이라고 적는다. 이 항목은 가환을 정의에서 빼고 (2)에서 증명한다. 출처의 반단순 원소(Definition 19.2)는 이 사이트의 ad-대각화 가능인 원소이다. Proposition 19.6 의 (i)–(iii)이 (5)이다. 출처는 L 이 반단순이고 형식이 비퇴화라고 하고, 이 항목은 아무 유한차원 리 대수의 킬링 형식에서 적는다. Corollary 19.4 가 (6)의 바탕이 되는 말이고 증명도 엥겔 정리를 쓰는 같은 길이다. 예 '대각합이 0인 3차 대각행렬' 은 Example 19.9 의 n = 3 인 경우와 같은 대상이다. Theorem 19.10 의 증명의 첫 부분은 극대성에서 반단순 부분이 토랄 부분대수에 든다는 것을 얻으며 (3)의 둘째 문장과 같은 논법이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.1 Weights and weight spaces, Proposition 2.1.5, p.47–48, Proposition 2.1.7, p.48, Remark 2.1.11, p.51–52"
    checked: original
    note: "출처는 토랄 부분대수라는 이름을 쓰지 않고, 가환인 부분대수 h 에 대하여 g 가 h-diagonalisable 이라고 말한다. Proposition 2.1.5 가 (5)의 (i), Proposition 2.1.7 이 (5)의 (ii)에 해당한다. Remark 2.1.11 은 대각행렬로 된 부분대수가 이 조건을 만족한다는 것과, 대각성분이 서로 다른 원소가 하나 있으면 그 부분대수가 자기 자신을 중심화한다는 것을 적는다. 출처가 sl_n 에서 드는 행렬은 대각성분이 1, 2, …, n−1, −n(n−1)/2 이고, n = 3 이면 예 '대각합이 0인 3차 대각행렬' 과 같은 부분대수의 diag(1, 2, −3) 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]라 하자. 반단순이라고 가정하지 않는다. 부분 리 대수, 가환, 동형사상, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다. ad-대각화 가능은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]], 중심화 부분 리 대수 $C_L(S)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 킬링 형식 $\operatorname{Kil}_L$은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 쌍대공간 $T^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다.

**토랄 부분대수.** $L$의 부분 리 대수 $T$가 $L$의 **토랄 부분대수**(toral subalgebra)인 것은 정확히 모든 $x \in T$가 $L$에서 ad-대각화 가능일 때, 곧 모든 $x \in T$에서 $L$ 위의 사상 $\operatorname{ad}(x)$가 대각화 가능일 때이다.

**극대 토랄 부분대수.** $L$의 토랄 부분대수 $\mathfrak{t}$가 $L$의 **극대 토랄 부분대수**(maximal toral subalgebra)인 것은 정확히 $\mathfrak{t} \subseteq T$인 $L$의 토랄 부분대수 $T$가 $\mathfrak{t}$뿐일 때이다.

**동시 고유공간.** $T$가 $L$의 토랄 부분대수이고 $\lambda \in T^\vee$일 때
$$
\begin{aligned}
L_\lambda = \{x \in L : \ &\text{모든 } h \in T\text{에서} \\
&[h, x] = \lambda(h)x\}
\end{aligned}
$$
로 정한다. $L_\lambda$는 $T$에 따라 달라진다. $T^\vee$의 영벡터, 곧 모든 값이 $0$인 범함수를 $0$으로 쓰면 $L_0 = C_L(T)$이다.

다음이 성립한다. $T$는 $L$의 토랄 부분대수이다.

1. (작은 경우) $\{0_L\}$은 토랄 부분대수이다. $x \in L$이 ad-대각화 가능이면 $\operatorname{span}_{\mathbb{C}}(x)$는 토랄 부분대수이다. $T$에 포함된 $L$의 부분 리 대수는 토랄 부분대수이다.
2. (가환) $T$는 가환이다. 따라서 $T \subseteq C_L(T)$이다.
3. (교환하는 원소 붙이기) $x \in L$이 ad-대각화 가능이고 모든 $h \in T$에서 $[h, x] = 0_L$이면 $T + \operatorname{span}_{\mathbb{C}}(x)$는 토랄 부분대수이다. 따라서 $\mathfrak{t}$가 극대 토랄 부분대수이고 $x \in C_L(\mathfrak{t})$가 ad-대각화 가능이면 $x \in \mathfrak{t}$이다.
4. (존재) $T \subseteq \mathfrak{t}$인 $L$의 극대 토랄 부분대수 $\mathfrak{t}$가 있다. 특히 $L$에는 극대 토랄 부분대수가 있다.
5. (동시 고유공간 분해)
   - (i) $L_\lambda \ne \{0_L\}$인 $\lambda \in T^\vee$는 유한 개이다. 이것을 겹치지 않게 늘어놓은 열이 $\lambda_1, \dots, \lambda_r$이면 $L$은 부분공간 $L_{\lambda_1}, \dots, L_{\lambda_r}$의 내부 직합이다. $W$가 $L$의 부분공간이고 모든 $h \in T$, $w \in W$에서 $[h, w] \in W$이면, $W$는 $W \cap L_{\lambda_1}, \dots, W \cap L_{\lambda_r}$의 내부 직합이다.
   - (ii) 모든 $\lambda, \mu \in T^\vee$에서 $[L_\lambda, L_\mu] \subseteq L_{\lambda + \mu}$이다.
   - (iii) $\lambda, \mu \in T^\vee$이고 $\lambda + \mu \ne 0$이면, 모든 $x \in L_\lambda$, $y \in L_\mu$에서 $\operatorname{Kil}_L(x, y) = 0$이다.
6. (반단순인 경우) $L$이 반단순이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이면, $\mathfrak{t} = \{0_L\}$인 것은 정확히 $L = \{0_L\}$일 때이다.
7. (동형사상) $L'$이 $\mathbb{C}$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수의 동형사상이면, $\varphi(T)$는 $L'$의 토랄 부분대수이고, $T$가 극대인 것은 정확히 $\varphi(T)$가 극대일 때이다. $\lambda \in T^\vee$에 대하여 $\lambda' \in \varphi(T)^\vee$을 $\lambda'(\varphi(h)) = \lambda(h)$($h \in T$)로 정하면 $\varphi(L_\lambda) = L'_{\lambda'}$이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$. We do not assume that $L$ is semisimple.

**Toral subalgebras.** A Lie subalgebra $T$ of $L$ is a **toral subalgebra** of $L$ exactly when every $x \in T$ is ad-diagonalizable in $L$, that is, when the map $\operatorname{ad}(x)$ on $L$ is diagonalizable for every $x \in T$.

**Maximal toral subalgebras.** A toral subalgebra $\mathfrak{t}$ of $L$ is a **maximal toral subalgebra** of $L$ exactly when $\mathfrak{t}$ is the only toral subalgebra $T$ of $L$ with $\mathfrak{t} \subseteq T$.

**Simultaneous eigenspaces.** For a toral subalgebra $T$ of $L$ and $\lambda \in T^\vee$, put
$$
\begin{aligned}
L_\lambda = \{x \in L : \ &[h, x] = \lambda(h)x \\
&\text{for all } h \in T\}.
\end{aligned}
$$
The space $L_\lambda$ depends on $T$. Writing $0$ for the zero vector of $T^\vee$, the functional all of whose values are $0$, we have $L_0 = C_L(T)$.

The following hold. $T$ is a toral subalgebra of $L$.

1. (Small cases) $\{0_L\}$ is a toral subalgebra. If $x \in L$ is ad-diagonalizable, then $\operatorname{span}_{\mathbb{C}}(x)$ is a toral subalgebra. Every Lie subalgebra of $L$ contained in $T$ is a toral subalgebra.
2. (Abelian) $T$ is abelian. Hence $T \subseteq C_L(T)$.
3. (Adjoining a commuting element) If $x \in L$ is ad-diagonalizable and $[h, x] = 0_L$ for all $h \in T$, then $T + \operatorname{span}_{\mathbb{C}}(x)$ is a toral subalgebra. Hence if $\mathfrak{t}$ is a maximal toral subalgebra and $x \in C_L(\mathfrak{t})$ is ad-diagonalizable, then $x \in \mathfrak{t}$.
4. (Existence) There is a maximal toral subalgebra $\mathfrak{t}$ of $L$ with $T \subseteq \mathfrak{t}$. In particular $L$ has a maximal toral subalgebra.
5. (Simultaneous eigenspace decomposition)
   - (i) There are only finitely many $\lambda \in T^\vee$ with $L_\lambda \ne \{0_L\}$. If $\lambda_1, \dots, \lambda_r$ lists them without repetition, then $L$ is the internal direct sum of the subspaces $L_{\lambda_1}, \dots, L_{\lambda_r}$. If $W$ is a subspace of $L$ with $[h, w] \in W$ for all $h \in T$, $w \in W$, then $W$ is the internal direct sum of $W \cap L_{\lambda_1}, \dots, W \cap L_{\lambda_r}$.
   - (ii) $[L_\lambda, L_\mu] \subseteq L_{\lambda + \mu}$ for all $\lambda, \mu \in T^\vee$.
   - (iii) If $\lambda, \mu \in T^\vee$ and $\lambda + \mu \ne 0$, then $\operatorname{Kil}_L(x, y) = 0$ for all $x \in L_\lambda$, $y \in L_\mu$.
6. (The semisimple case) If $L$ is semisimple and $\mathfrak{t}$ is a maximal toral subalgebra of $L$, then $\mathfrak{t} = \{0_L\}$ exactly when $L = \{0_L\}$.
7. (Isomorphisms) If $L'$ is a Lie algebra over $\mathbb{C}$ and $\varphi : L \to L'$ is an isomorphism of Lie algebras, then $\varphi(T)$ is a toral subalgebra of $L'$, and $T$ is maximal exactly when $\varphi(T)$ is maximal. For $\lambda \in T^\vee$, define $\lambda' \in \varphi(T)^\vee$ by $\lambda'(\varphi(h)) = \lambda(h)$ ($h \in T$); then $\varphi(L_\lambda) = L'_{\lambda'}$.
:::

## 직관

리 대수의 원소 $x$ 하나를 알고 싶으면 $\operatorname{ad}(x)$의 고윳값과 고유공간을 보면 됩니다. $\operatorname{ad}(x)$가 대각화 가능이면 $L$ 전체가 고유공간으로 깨끗이 나뉩니다. 이런 원소를 하나만 쓰지 않고 여럿을 한꺼번에 써서 $L$을 더 잘게 나누려는 것이 토랄 부분대수입니다.

도서관의 책을 정리하는 일에 견주어 봅시다. 분류 기준 하나로 나누면 책장 몇 개가 나오고, 기준을 더하면 책장마다 칸이 생깁니다. 기준 하나가 토랄 부분대수의 원소 $h$이고, 칸의 이름표가 모든 $h$에서의 고윳값을 한꺼번에 적은 범함수 $\lambda$이며, 칸이 $L_\lambda$입니다. 더할 수 있는 기준을 다 더한 것이 극대 토랄 부분대수입니다. 비유와 다른 점은 이름표끼리 더할 수 있다는 것입니다. (5)의 (ii)는 $\lambda$ 칸의 원소와 $\mu$ 칸의 원소의 괄호가 $\lambda + \mu$ 칸에 놓인다고 말합니다.

여러 사상을 함께 대각화하려면 서로 교환해야 합니다. 그래서 가환이라는 조건을 따로 붙여야 할 것 같지만, (2)는 그럴 필요가 없다고 말합니다. 원소마다 대각화 가능이면 부분 리 대수라는 것만으로 저절로 교환합니다.

(4)의 극대 토랄 부분대수는 하나로 정해지지 않을 수 있습니다. 아래의 첫 예에서 두 개를 봅니다.

책에 따라 **카르탕 부분대수**(Cartan subalgebra)라는 이름을 만나게 됩니다. 출처의 Etingof 는 반단순 리 대수 $L$에서 $C_L(T) = T$인 토랄 부분대수 $T$를 그렇게 부르고, 이것은 극대 토랄 부분대수와 같은 것입니다([[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]]).

## 성질의 증명

:::proof
**쓰는 사실.** "교환의 (n)"은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], "형식의 (n)"은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (n)이다. $\operatorname{ad} : L \to L(L, L)$은 선형이고 $\operatorname{ad}([x, y]) = \operatorname{ad}(x) \circ \operatorname{ad}(y) - \operatorname{ad}(y) \circ \operatorname{ad}(x)$이다([[lie-algebra|리 대수]]의 (9)의 (ii)). 따라서 $[x, y] = 0_L$이면 $\operatorname{ad}(x)$와 $\operatorname{ad}(y)$는 교환한다. 이것을 (가)라 하자.

**1의 증명.** $\operatorname{ad}(0_L)$은 영사상이고 대각화 가능이다(교환의 (1)의 (나)에서 $L$을 생성하는, $0_L$이 아닌 벡터의 열을 잡는다. $L = \{0_L\}$이면 빈 열을 잡는다). $\operatorname{span}_{\mathbb{C}}(x)$는 가환인 부분 리 대수이고, $\operatorname{ad}(cx) = c \operatorname{ad}(x)$는 교환의 (4)에 의해 대각화 가능이다. 마지막 문장은 정의에서 바로 나온다.

**2의 증명.** $x \in T$라 하고 모든 $y \in T$에서 $[x, y] = 0_L$임을 보인다. $T$는 부분 리 대수이므로 $T$는 $\operatorname{ad}(x)$-[[invariant-subspace-over-a-field|불변]]이고, 교환의 (2)에 의해 $T$로 제한한 사상 $S = \operatorname{ad}(x)|_T$는 대각화 가능이다. 교환의 (1)에 의해 $T$는 $S$의 고유벡터의 열로 생성된다. 따라서 $S$의 고유벡터 $y$가 모두 고윳값 $0$에 속함을 보이면 $S$는 영사상이다.

$y \in T$, $y \ne 0_L$이고 $[x, y] = ay$라 하자. $y \in T$이므로 $R = \operatorname{ad}(y)|_T$도 $T$ 위의 대각화 가능인 사상이다. $x \in T$이고 $Rx = [y, x] = -ay$이므로
$$
R(Rx) = -a[y, y] = 0_L
$$
이다. 교환의 (1)에 의해 서로 다른 복소수 $\mu_1, \dots, \mu_s$가 있어 $T$는 $\operatorname{Ker}(R - \mu_k i_T)$들의 내부 직합이다. $x$의 성분을 $x_k$라 하면 $R(Rx) = \sum_{k=1}^{s} \mu_k^2 x_k = 0_L$이고, 성분이 하나로 정해지므로 모든 $k$에서 $\mu_k^2 x_k = 0_L$이다. $\mu_k = 0$이거나 $x_k = 0_L$이므로 $\mu_k x_k = 0_L$이고, $Rx = \sum_{k=1}^{s} \mu_k x_k = 0_L$이다. 곧 $-ay = 0_L$이고 $y \ne 0_L$이므로 $a = 0$이다.

**3의 증명.** $T' = T + \operatorname{span}_{\mathbb{C}}(x)$라 하자. (2)와 가정에 의해 $T'$의 두 원소의 괄호는 언제나 $0_L$이므로 $T'$은 부분 리 대수이다. $T'$의 원소는 $h + cx$($h \in T$, $c \in \mathbb{C}$) 꼴이다. $\operatorname{ad}(h)$와 $\operatorname{ad}(cx)$는 대각화 가능이고 $[h, cx] = 0_L$이므로 (가)에 의해 교환한다. 교환의 (4)에 의해 그 합 $\operatorname{ad}(h + cx)$는 대각화 가능이다. $T = \mathfrak{t}$가 극대이면 $\mathfrak{t} \subseteq T'$이므로 $T' = \mathfrak{t}$이고 $x \in \mathfrak{t}$이다.

**4의 증명.** $T$를 포함하는 $L$의 토랄 부분대수의 차원은 $\dim_{\mathbb{C}} L$ 이하이고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)), 그런 부분대수는 $T$ 자신이 있다. 그 가운데 차원이 가장 큰 것을 $\mathfrak{t}$라 하자. $\mathfrak{t} \subseteq T'$이고 $T'$이 토랄 부분대수이면 $T \subseteq T'$이므로 $\dim_{\mathbb{C}} T' \le \dim_{\mathbb{C}} \mathfrak{t}$이고, 같은 (5)에 의해 $T' = \mathfrak{t}$이다. 마지막 문장은 $T = \{0_L\}$로 둔 것이다.

**5의 증명.** (i) $h \in T$에서의 값이 $\operatorname{ad}(h)$인 함수 $\rho : T \to L(L, L)$은 선형이고 값은 모두 대각화 가능이며, (2)와 (가)에 의해 서로 교환한다. 교환의 (3)을 $\rho$에 쓴 것이 (i)이다.

(ii) $x \in L_\lambda$, $y \in L_\mu$이고 $h \in T$이면 리 대수의 (1)의 (ii)에 의해
$$
\begin{aligned}
[h, [x, y]] &= [[h, x], y] + [x, [h, y]] \\
&= (\lambda(h) + \mu(h))[x, y]
\end{aligned}
$$
이다. 곧 $[x, y] \in L_{\lambda + \mu}$이고 $L_{\lambda + \mu}$는 부분공간이다.

(iii) $x \in L_\lambda$, $y \in L_\mu$이고 $h \in T$라 하자. 형식의 (2)의 불변성에 의해
$$
\begin{aligned}
\lambda(h) \operatorname{Kil}_L(x, y) &= -\operatorname{Kil}_L([x, h], y) \\
&= -\operatorname{Kil}_L(x, [h, y]) \\
&= -\mu(h) \operatorname{Kil}_L(x, y)
\end{aligned}
$$
이다. 곧 모든 $h \in T$에서 $(\lambda + \mu)(h) \operatorname{Kil}_L(x, y) = 0$이다. $(\lambda + \mu)(h) \ne 0$인 $h$가 있으므로 $\operatorname{Kil}_L(x, y) = 0$이다.

**6의 증명.** $L = \{0_L\}$이면 $\mathfrak{t} = \{0_L\}$이다. 거꾸로 $\mathfrak{t} = \{0_L\}$이라 하자. $x \in L$이고 $x = x_s + x_n$이 추상 조르당 분해이면([[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]의 (3)), $x_s$는 ad-대각화 가능이고 $C_L(\mathfrak{t}) = L$이므로 (3)에 의해 $x_s \in \mathfrak{t} = \{0_L\}$이다. 따라서 $\operatorname{ad}(x) = \operatorname{ad}(x_n)$은 멱영사상이다. [[engel-theorem|엥겔 정리]]의 (4)의 (i)에 의해 $L$은 멱영 리 대수이고, [[nilpotent-lie-algebra|멱영 리 대수]]의 (1)의 (iv)에 의해 [[solvable-lie-algebra|가해]]이다. 가해이면서 반단순인 리 대수는 $\{0_L\}$뿐이다([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (2)의 (i)).

**7의 증명.** $L'$은 $L$과 동형이므로 유한차원이고, $\varphi(T)$는 $L'$의 부분 리 대수이다([[homomorphism-theorems-for-lie-algebras|리 대수의 동형 정리]]의 (5)의 (i)). 같은 (5)의 (iv)에 의해 $\operatorname{ad}(\varphi(x)) = \varphi \circ \operatorname{ad}(x) \circ \varphi^{-1}$이고, 교환의 (2)에 의해 $x \in T$이면 이것은 대각화 가능이다. $T$가 극대이고 $T'$이 $\varphi(T) \subseteq T'$인 토랄 부분대수이면, 방금 보인 것을 동형사상 $\varphi^{-1}$에 써서 $\varphi^{-1}(T')$은 $T$를 포함하는 토랄 부분대수이다. 따라서 $\varphi^{-1}(T') = T$이고 $T' = \varphi(T)$이다. 거꾸로는 $\varphi^{-1}$에 같은 논법을 쓴다. $x \in L_\lambda$이고 $h \in T$이면 $[\varphi(h), \varphi(x)] = \varphi([h, x]) = \lambda'(\varphi(h))\varphi(x)$이므로 $\varphi(L_\lambda) \subseteq L'_{\lambda'}$이고, $\varphi^{-1}$에 쓰면 거꾸로의 포함을 얻는다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 두 극대 토랄 부분대수]
$H$, $X$, $Y$는 [[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)의 기저입니다. $\operatorname{ad}(H)$는 $H$, $X$, $Y$를 고윳값 $0$, $2$, $-2$의 고유벡터로 가지므로 대각화 가능이고, $\operatorname{span}_{\mathbb{C}}(H)$는 토랄 부분대수입니다. $aH + bX + cY$와 $H$의 괄호는 $-2bX + 2cY$이므로 $H$와 교환하는 원소는 $H$의 스칼라배뿐입니다. $H$를 품는 토랄 부분대수는 가환이므로 이것이 극대입니다.

$W = X + Y$도 됩니다. $[W, H - X + Y] = 2(H - X + Y)$이고 $[W, H + X - Y] = -2(H + X - Y)$이며 $[W, W] = 0$입니다. 이 세 고유벡터가 $\mathfrak{sl}_2(\mathbb{C})$를 생성합니다. $aH + bX + cY$와 $W$의 괄호는 $2aX - 2aY + (b - c)H$이므로 $W$와 교환하는 원소는 $W$의 스칼라배뿐이고, $\operatorname{span}_{\mathbb{C}}(W)$도 극대입니다. 극대 토랄 부분대수는 하나로 정해지지 않습니다.
:::

:::example[대각합이 0인 3차 대각행렬]
$L = \mathfrak{sl}_3(\mathbb{C})$이고 $T$가 $L$의 대각행렬 전체라 합시다. $E_{i,j}$는 $(i, j)$ 성분만 $1$인 행렬입니다. $h = \operatorname{diag}(h_1, h_2, h_3)$이면 $[h, E_{i,j}] = (h_i - h_j)E_{i,j}$이고 $h$는 $T$의 원소와 교환합니다. $L$은 $T$의 원소와 $i \ne j$인 $E_{i,j}$로 생성되므로 $\operatorname{ad}(h)$는 대각화 가능이고, $T$는 $2$차원 토랄 부분대수입니다. $\operatorname{diag}(1, 2, -3)$과 교환하는 행렬은 대각행렬뿐이므로 $T$를 품는 가환 부분 리 대수는 $T$뿐이고, $T$는 극대입니다.
:::

:::counterexample[가환이지만 토랄이 아닌 부분 리 대수]
$\mathfrak{sl}_2(\mathbb{C})$에서 $\operatorname{span}_{\mathbb{C}}(X)$는 가환입니다. 그러나 $\operatorname{ad}(X)$는 $Y$를 $H$로, $H$를 $-2X$로, $X$를 $0$으로 보내므로 세제곱하면 영사상이 되고, 영사상은 아닙니다. 대각화 가능이면서 멱영인 사상은 영사상뿐이므로 $X$는 ad-대각화 가능이 아닙니다. (2)의 역은 성립하지 않습니다.
:::

:::counterexample[토랄 부분대수 둘의 합]
$\operatorname{span}_{\mathbb{C}}(H) + \operatorname{span}_{\mathbb{C}}(X + Y)$는 부분 리 대수도 아닙니다. $[H, X + Y] = 2X - 2Y$가 그 밖에 있습니다. (3)에서 교환한다는 가정은 뺄 수 없습니다.
:::

:::counterexample[극대 토랄 부분대수가 영벡터뿐인 리 대수]
기저 $d, u, v$와 괄호
$$
\begin{aligned}
[d, u] &= u, \quad [d, v] = u + v, \\
[u, v] &= 0
\end{aligned}
$$
로 정한 $3$차원 리 대수 $L$을 봅시다. $a \ne 0$이면 $\operatorname{ad}(ad + bu + cv)$를 불변 부분공간 $\operatorname{span}_{\mathbb{C}}(u, v)$로 제한한 것은 $u$를 $au$로, $v$를 $au + av$로 보냅니다. 이 사상은 대각화 가능이 아니므로 $ad + bu + cv$도 ad-대각화 가능이 아닙니다. $a = 0$이고 $w = bu + cv \ne 0$이면 $\operatorname{ad}(w)$는 $d$를 $-[d, w] \ne 0$으로 보내고 두 번 하면 영사상입니다. 이번에도 대각화 가능이 아닙니다. 따라서 $L$의 토랄 부분대수는 $\{0\}$뿐입니다. $L \ne \{0\}$인데 그렇습니다. (6)에서 반단순이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$T$가 $L$의 토랄 부분대수이고 $M$이 $T$를 품는 $L$의 부분 리 대수이면 $T$는 $M$의 토랄 부분대수인가?]
그렇습니다. $x \in T$이면 $M$은 $\operatorname{ad}(x)$-불변이고, 대각화 가능인 사상을 불변 부분공간으로 제한한 것은 대각화 가능입니다. 거꾸로는 성립하지 않을 수 있습니다. $M = \operatorname{span}_{\mathbb{C}}(X)$는 가환이므로 $M$ 자신의 토랄 부분대수이지만 $\mathfrak{sl}_2(\mathbb{C})$의 토랄 부분대수는 아닙니다.
:::

:::check[$L_\lambda \ne \{0_L\}$인 $\lambda$가 $0$뿐이면 $T$는 $L$의 어디에 있는가?]
(5)의 (i)에 의해 $L = L_0 = C_L(T)$입니다. 곧 $T$의 모든 원소가 $L$의 모든 원소와 교환하므로 $T$는 중심 $Z(L)$에 들어 있습니다. $L$이 반단순이면 중심이 $\{0_L\}$이므로 $T = \{0_L\}$입니다.
:::
