---
title: 불변 형식과 킬링 형식
title_en: Invariant Forms and the Killing Form
aliases: [킬링 형식, 불변인 쌍선형 범함수, 표현의 대각합 형식, Killing form, invariant bilinear form, trace form of a representation]
kind: definition
field: lie-groups
msc: ["17B20", "17B05"]
level: undergrad
summary: 유한차원 복소 리 대수 위의 불변인 대칭 쌍선형 범함수를 정의하고, 표현에서 대각합으로 만든 형식이 불변임을 보인다. 딸림 표현에서 만든 것이 킬링 형식이고, 아이디얼로 제한한 킬링 형식은 그 아이디얼의 킬링 형식과 같다.
requires: [complex-field, characteristic-of-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, invariant-subspace-over-a-field, internal-direct-sum-of-submodules, dual-space, bilinear-map-over-a-field, quadratic-form-over-a-field, nondegenerate-quadratic-form, lie-algebra, representation-of-a-lie-algebra, homomorphism-theorems-for-lie-algebras, direct-sum-of-lie-algebras, orthogonal-complement]
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.2 Invariant inner products 의 첫 문단, Example 16.11, Proposition 16.12, Exercise 16.13, Example 16.15, p.84; 16.3 The Killing form and the Cartan criteria, Definition 16.17, p.85; 17절의 17.3, Theorem 17.4 의 증명, p.88"
    checked: original
    note: "출처 Example 16.11 이 표현에서 만든 형식과 (2)이고, Proposition 16.12 가 (3)의 첫 문장이며 그 증명은 Exercise 16.13 으로 남겨져 있다. Definition 16.17 이 킬링 형식의 정의이다. (4)의 둘째 등식은 출처 Theorem 17.4 의 증명(p.88)이 괄호 안에서 쓰는 사실이다. 불변의 정의는 16.2 의 첫 문단에 있다. 예 '$\\mathfrak{sl}_n(\\mathbb{C})$의 킬링 형식은 비퇴화이다' 와 가까운 것으로 Example 16.15 가 gl_n 의 표준 표현의 대각합 형식이 비퇴화임을 행렬 단위로 보인다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Definition 1.3.10, p.18, Lemma 1.3.11 과 그 증명, p.19, Example 1.3.12, Exercise 1.3.13, p.20"
    checked: original
    note: "Lemma 1.3.11 의 (a)와 (b)가 킬링 형식에 대한 (2)와 (3)이고, (c)의 증명 안에 (5)가 있다. Exercise 1.3.13 이 (4)의 둘째 등식을 묻고, 기저를 늘려 행렬을 보라는 도움말을 준다. 이 항목은 몫공간의 대각합으로 증명한다. Example 1.3.12 의 (a)가 (5)의 마지막 문장이고, (b)는 예 '$\\mathfrak{sl}_2(\\mathbb{C})$의 킬링 형식' 의 값을 딸림 표현의 행렬로 구한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 유한차원 [[lie-algebra|리 대수]]라 하자. 부분 리 대수, 아이디얼, 가환, 동형사상, 딸림 표현 $\operatorname{ad}$, 리 대수 $\mathfrak{gl}_n(\mathbb{C})$와 $\mathfrak{sl}_n(\mathbb{C})$는 그 항목의 것이다. 표현은 [[representation-of-a-lie-algebra|리 대수의 표현]], 아이디얼의 직합은 [[direct-sum-of-lie-algebras|리 대수의 직합]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 쌍선형 범함수는 [[bilinear-map-over-a-field|쌍선형사상]], 쌍선형 범함수가 대칭이라는 것은 [[quadratic-form-over-a-field|체 위의 이차형식]], 쌍대공간 $V^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다. 복소수 자리에 쓴 정수는 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**비퇴화와 직교여공간.** $V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $b : V \times V \to \mathbb{C}$가 대칭 쌍선형 범함수라 하자. $V$의 [[span-and-independence-over-a-field|부분공간]] $W$에 대하여
$$
\begin{aligned}
W^\perp = \{v \in V : \ &\text{모든 } w \in W\text{에서} \\
&b(v, w) = 0\}
\end{aligned}
$$
을 $b$에 관한 $W$의 **직교여공간**(orthogonal complement)이라 한다. 내적에 관한 [[orthogonal-complement|직교여공간]]의 정의에서 내적을 $b$로 바꾼 것이지만, $b(x, x) > 0$이라는 조건은 없다. $b$가 **비퇴화**(nondegenerate)인 것은 정확히 $V^\perp = \{0_V\}$일 때이다. $x$에서의 값이 $b(x, x)$인 이차형식 $q$의 대칭 쌍선형 범함수 $b_q$는 $b$이므로(체 위의 이차형식의 (1)), 이것은 $q$가 [[nondegenerate-quadratic-form|비퇴화 이차형식]]이라는 것과 같다.

**불변.** 대칭 쌍선형 범함수 $b : L \times L \to \mathbb{C}$가 **불변**(invariant)인 것은 정확히 모든 $x, y, z \in L$에서
$$
b([x, y], z) = b(x, [y, z])
$$
일 때이다.

**대각합 형식과 킬링 형식.** $(V, \sigma)$가 $L$의 표현일 때, 모든 $x, y \in L$에서
$$
b_\sigma(x, y) = \operatorname{tr}(\sigma(x) \circ \sigma(y))
$$
인 함수 $b_\sigma : L \times L \to \mathbb{C}$를 표현 $\sigma$의 **대각합 형식**(trace form)이라 한다. 딸림 표현의 대각합 형식을 $L$의 **킬링 형식**(Killing form)이라 하고 $\operatorname{Kil}_L$로 쓴다. 곧
$$
\operatorname{Kil}_L(x, y) = \operatorname{tr}(\operatorname{ad}(x) \circ \operatorname{ad}(y))
$$
이다. $L$의 부분 리 대수 $M$에 대하여 $\operatorname{Kil}_M$은 $M$ 자신을 리 대수로 본 킬링 형식이다.

다음이 성립한다.

1. (직교여공간) $V$, $b$, $W$가 위와 같다고 하자.
   - (i) $W^\perp$는 $V$의 부분공간이고 $\dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W^\perp \ge \dim_{\mathbb{C}} V$이다.
   - (ii) $W \cap W^\perp = \{0_V\}$이면 $V$는 $W$, $W^\perp$의 내부 직합이다. $b$가 비퇴화라고 가정하지 않는다.
   - (iii) $b$가 비퇴화이면, 모든 $f \in V^\vee$에 대하여 모든 $x \in V$에서 $f(x) = b(v, x)$인 $v \in V$가 정확히 하나 있다. 또 $\dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W^\perp = \dim_{\mathbb{C}} V$이고 $(W^\perp)^\perp = W$이다.
2. (불변성) $(V, \sigma)$가 $L$의 표현이면 $b_\sigma$는 불변인 대칭 쌍선형 범함수이다. 특히 $\operatorname{Kil}_L$이 그렇다.
3. (아이디얼의 직교여공간) $b$가 $L$ 위의 불변인 대칭 쌍선형 범함수이고 $I$가 $L$의 아이디얼이면, $b$에 관한 $I^\perp$는 $L$의 아이디얼이다. 특히 $L^\perp$는 $L$의 아이디얼이다. 더하여 $b$가 비퇴화이면 모든 $x \in I$, $y \in I^\perp$에서 $[x, y] = 0_L$이다.
4. (아이디얼의 킬링 형식) $I$가 $L$의 아이디얼이라 하자. $x \in I$이고 $y \in L$이면
   $$
   \begin{aligned}
   &\operatorname{Kil}_L(x, y) \\
   &= \operatorname{tr}\bigl((\operatorname{ad}(x) \circ \operatorname{ad}(y))|_I\bigr)
   \end{aligned}
   $$
   이다. 따라서 모든 $x, y \in I$에서 $\operatorname{Kil}_I(x, y) = \operatorname{Kil}_L(x, y)$이다.
5. (가환 아이디얼) $A$가 $L$의 가환인 아이디얼이면 모든 $a \in A$, $x \in L$에서 $\operatorname{Kil}_L(a, x) = 0$이다. 특히 $L$이 가환이면 $\operatorname{Kil}_L$의 모든 값이 $0$이다.
6. (동형사상) $L'$이 $\mathbb{C}$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수의 동형사상이면, 모든 $x, y \in L$에서 $\operatorname{Kil}_{L'}(\varphi(x), \varphi(y)) = \operatorname{Kil}_L(x, y)$이다.
7. (직합) $r \ge 0$이고 $L$이 아이디얼 $I_1, \dots, I_r$의 직합이며 $x, y \in L$의 $I_k$-성분이 $x_k$, $y_k$이면
   $$
   \operatorname{Kil}_L(x, y) = \sum_{k=1}^{r} \operatorname{Kil}_{I_k}(x_k, y_k)
   $$
   이다. 따라서 $\operatorname{Kil}_L$이 비퇴화인 것은 정확히 모든 $\operatorname{Kil}_{I_k}$가 비퇴화일 때이다.
8. (행렬) $n$이 자연수이고 $A, B \in \mathfrak{gl}_n(\mathbb{C})$이면
   $$
   \begin{aligned}
   &\operatorname{Kil}_{\mathfrak{gl}_n(\mathbb{C})}(A, B) \\
   &\quad = 2n \operatorname{tr}(AB) \\
   &\qquad - 2 \operatorname{tr} A \operatorname{tr} B
   \end{aligned}
   $$
   이고, $A, B \in \mathfrak{sl}_n(\mathbb{C})$이면 $\operatorname{Kil}_{\mathfrak{sl}_n(\mathbb{C})}(A, B) = 2n \operatorname{tr}(AB)$이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$. Integers appearing where complex numbers are expected are read as complex numbers.

Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ and $b : V \times V \to \mathbb{C}$ a symmetric bilinear form. For a subspace $W$ of $V$, the **orthogonal complement** of $W$ with respect to $b$ is $W^\perp = \{v \in V : b(v, w) = 0 \text{ for all } w \in W\}$; this is the usual definition with the inner product replaced by $b$, but without the condition $b(x, x) > 0$. The form $b$ is **nondegenerate** if $V^\perp = \{0_V\}$; equivalently, the quadratic form $q(x) = b(x, x)$, whose symmetric bilinear form is $b$, is nondegenerate.

A symmetric bilinear form $b$ on $L$ is **invariant** if $b([x, y], z) = b(x, [y, z])$ for all $x, y, z \in L$.

For a representation $(V, \sigma)$ of $L$, the function $b_\sigma(x, y) = \operatorname{tr}(\sigma(x) \circ \sigma(y))$ is called the **trace form** of $\sigma$. The trace form of the adjoint representation is the **Killing form** of $L$, written $\operatorname{Kil}_L$; thus $\operatorname{Kil}_L(x, y) = \operatorname{tr}(\operatorname{ad}(x) \circ \operatorname{ad}(y))$. For a subalgebra $M$ of $L$, $\operatorname{Kil}_M$ is the Killing form of $M$ regarded as a Lie algebra in its own right.

The following hold.

1. (Orthogonal complements) Let $V$, $b$, $W$ be as above.
   - (i) $W^\perp$ is a subspace of $V$, and $\dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W^\perp \ge \dim_{\mathbb{C}} V$.
   - (ii) If $W \cap W^\perp = \{0_V\}$, then $V$ is the internal direct sum of $W$ and $W^\perp$. Here $b$ is not assumed to be nondegenerate.
   - (iii) If $b$ is nondegenerate, then for every $f \in V^\vee$ there is exactly one $v \in V$ with $f(x) = b(v, x)$ for all $x \in V$. Moreover $\dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W^\perp = \dim_{\mathbb{C}} V$ and $(W^\perp)^\perp = W$.
2. (Invariance) If $(V, \sigma)$ is a representation of $L$, then $b_\sigma$ is an invariant symmetric bilinear form. In particular so is $\operatorname{Kil}_L$.
3. (Orthogonal complement of an ideal) If $b$ is an invariant symmetric bilinear form on $L$ and $I$ is an ideal of $L$, then $I^\perp$ with respect to $b$ is an ideal of $L$. In particular $L^\perp$ is an ideal of $L$. If in addition $b$ is nondegenerate, then $[x, y] = 0_L$ for all $x \in I$ and $y \in I^\perp$.
4. (Killing form of an ideal) Let $I$ be an ideal of $L$. If $x \in I$ and $y \in L$, then $\operatorname{Kil}_L(x, y) = \operatorname{tr}\bigl((\operatorname{ad}(x) \circ \operatorname{ad}(y))|_I\bigr)$. Hence $\operatorname{Kil}_I(x, y) = \operatorname{Kil}_L(x, y)$ for all $x, y \in I$.
5. (Abelian ideals) If $A$ is an abelian ideal of $L$, then $\operatorname{Kil}_L(a, x) = 0$ for all $a \in A$, $x \in L$. In particular, if $L$ is abelian then $\operatorname{Kil}_L$ is identically $0$.
6. (Isomorphisms) If $L'$ is a Lie algebra over $\mathbb{C}$ and $\varphi : L \to L'$ is an isomorphism of Lie algebras, then $\operatorname{Kil}_{L'}(\varphi(x), \varphi(y)) = \operatorname{Kil}_L(x, y)$ for all $x, y \in L$.
7. (Direct sums) If $r \ge 0$, $L$ is the direct sum of ideals $I_1, \dots, I_r$, and $x_k$, $y_k$ are the $I_k$-components of $x, y \in L$, then $\operatorname{Kil}_L(x, y) = \sum_{k=1}^{r} \operatorname{Kil}_{I_k}(x_k, y_k)$. Hence $\operatorname{Kil}_L$ is nondegenerate if and only if every $\operatorname{Kil}_{I_k}$ is nondegenerate.
8. (Matrices) If $n$ is a positive integer and $A, B \in \mathfrak{gl}_n(\mathbb{C})$, then $\operatorname{Kil}_{\mathfrak{gl}_n(\mathbb{C})}(A, B) = 2n \operatorname{tr}(AB) - 2 \operatorname{tr} A \operatorname{tr} B$; and if $A, B \in \mathfrak{sl}_n(\mathbb{C})$, then $\operatorname{Kil}_{\mathfrak{sl}_n(\mathbb{C})}(A, B) = 2n \operatorname{tr}(AB)$.
:::

## 직관

리 대수에는 처음부터 주어진 내적이 없습니다. 그런데 괄호만 있으면 두 원소에 수 하나를 붙이는 방법이 있습니다. 원소 $x$를 선형사상 $\operatorname{ad}(x)$로 바꾸고, 두 사상을 합성해 대각합을 취하는 것입니다. 이렇게 얻은 킬링 형식은 따로 고른 것이 없으므로 리 대수의 동형사상으로 옮겨도 값이 그대로입니다.

불변이라는 조건은 괄호와 형식이 어긋나지 않는다는 뜻입니다. 정의의 등식에서 부호를 옮기면 $b([y, x], z) + b(x, [y, z]) = 0$이 됩니다. 두 자리에 $\operatorname{ad}(y)$를 번갈아 적용해 더하면 $0$이라는 말이고, 곱의 미분법으로 "$b(x, z)$의 변화량이 $0$"이라고 읽을 수 있습니다. 이 조건 덕분에 아이디얼에 수직인 것들이 다시 아이디얼이 됩니다.

내적과 다른 점도 있습니다. 값이 복소수이고, $b(x, x) = 0$인데 $x \ne 0$일 수 있으며, 비퇴화가 아닐 수도 있습니다. 그래서 $W$와 $W^\perp$가 겹치지 않는다는 보장이 없습니다. (1)의 (ii)는 겹치지 않는다는 것만 확인하면 공간이 둘로 쪼개진다고 말해 줍니다.

$\operatorname{Kil}_M$과, $\operatorname{Kil}_L$을 $M$으로 제한한 것은 서로 다른 공간 위의 대각합입니다. 앞의 것은 $M$ 위에서, 뒤의 것은 $L$ 위에서 구합니다. $M$이 아이디얼이고 $x \in M$이면 $\operatorname{ad}(x)$의 값이 모두 $M$에 떨어져 바깥쪽이 대각합에 보태는 것이 없으므로 둘이 같아집니다.

## 성질의 증명

:::proof
**1의 증명.** $v \in V$에 대하여 $w \in W$에서의 값이 $b(v, w)$인 함수를 $\Phi(v)$라 하자. $b$가 쌍선형이므로 $\Phi(v) \in W^\vee$이고 $\Phi : V \to W^\vee$는 [[linear-maps-over-a-field|선형사상]]이며 $\operatorname{Ker} \Phi = W^\perp$이다.

(i) 핵은 부분공간이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)과 (4)의 (iii)에 의해 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W^\perp + \operatorname{rank} \Phi \le \dim_{\mathbb{C}} W^\perp + \dim_{\mathbb{C}} W^\vee$이고, $\dim_{\mathbb{C}} W^\vee = \dim_{\mathbb{C}} W$이다([[dual-space|쌍대공간과 쌍대기저]]의 (3)).

(ii) $W \cap W^\perp = \{0_V\}$이면 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (iii)과 (i)에 의해 $\dim_{\mathbb{C}}(W + W^\perp) = \dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W^\perp \ge \dim_{\mathbb{C}} V$이다. 부분공간의 차원은 전체의 차원을 넘지 않으므로 $W + W^\perp = V$이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)). [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $V$는 $W$, $W^\perp$의 내부 직합이다.

(iii) $b$가 비퇴화이면 $q(x) = b(x, x)$인 이차형식 $q$가 비퇴화이고 $b_q = b$이다($\mathbb{C}$의 [[characteristic-of-a-ring|표수]]는 $0$이다). 첫 문장은 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (4)이다. 이제 $g \in W^\vee$를 잡는다. $W$의 기저를 $V$의 기저로 늘리고(기저로 늘리기와 줄이기의 (2)), 늘린 벡터에서는 값을 $0$으로, $W$의 기저의 벡터에서는 $g$의 값으로 정하면 $W$에서 $g$와 같은 $f \in V^\vee$가 있다(쌍대공간과 쌍대기저의 (1)). $f(x) = b(v, x)$인 $v$를 잡으면 $\Phi(v) = g$이므로 $\Phi$는 전사이다. 따라서 (i)의 부등식에서 $\operatorname{rank} \Phi = \dim_{\mathbb{C}} W$이고 등호가 성립한다. $b$가 대칭이므로 $W \subseteq (W^\perp)^\perp$이고, 방금의 등식을 $W$와 $W^\perp$에 쓰면 $\dim_{\mathbb{C}} (W^\perp)^\perp = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} W^\perp = \dim_{\mathbb{C}} W$이므로 둘은 같다.

**2의 증명.** $\sigma$가 선형이고 합성이 각 자리에서 선형이며([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)) 대각합이 선형이므로([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (i)) $b_\sigma$는 쌍선형이다. 같은 (3)의 (ii)의 $\operatorname{tr}(S \circ T) = \operatorname{tr}(T \circ S)$에 의해 대칭이다. $S = \sigma(x)$, $T = \sigma(y)$, $R = \sigma(z)$라 하고 합성 기호를 줄여 쓰면 $\sigma([x, y]) = ST - TS$, $\sigma([y, z]) = TR - RT$이므로
$$
\begin{aligned}
b_\sigma([x, y], z) &= \operatorname{tr}(STR) - \operatorname{tr}(TSR), \\
b_\sigma(x, [y, z]) &= \operatorname{tr}(STR) - \operatorname{tr}(SRT)
\end{aligned}
$$
이다. $\operatorname{tr}(T(SR)) = \operatorname{tr}((SR)T)$이므로 둘은 같다. $L$이 유한차원이므로 $\operatorname{ad}$는 표현이다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iv)).

**3의 증명.** $y \in I^\perp$, $x \in L$이라 하자. 모든 $w \in I$에서 $[x, w] \in I$이므로
$$
b([y, x], w) = b(y, [x, w]) = 0
$$
이다. 곧 $[y, x] \in I^\perp$이고 $[x, y] = -[y, x] \in I^\perp$이다. $I = L$로 두면 둘째 문장이다. $b$가 비퇴화이고 $x \in I$, $y \in I^\perp$라 하자. 모든 $z \in L$에서 $[y, z] \in I^\perp$이므로 $b([x, y], z) = b(x, [y, z]) = 0$이다. 따라서 $[x, y] \in L^\perp = \{0_L\}$이다.

**4의 증명.** $x \in I$, $y \in L$이고 $T = \operatorname{ad}(x) \circ \operatorname{ad}(y)$라 하자. 모든 $z \in L$에서 $Tz = [x, [y, z]] \in I$이다. 따라서 $I$는 $T$에 대하여 [[invariant-subspace-over-a-field|불변]]이고 $T$가 $L/I$에 유도하는 사상은 영사상이다. [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (2)에 의해 $\operatorname{tr} T = \operatorname{tr}(T|_I) + 0$이다. $y \in I$이기도 하면 $I$ 위에서 $\operatorname{ad}(x)$와 $\operatorname{ad}(y)$를 제한한 것이 리 대수 $I$의 딸림 표현의 값이므로 $\operatorname{tr}(T|_I) = \operatorname{Kil}_I(x, y)$이다.

**5의 증명.** $a \in A$, $x \in L$이고 $T = \operatorname{ad}(a) \circ \operatorname{ad}(x)$라 하자. (4)에 의해 $\operatorname{Kil}_L(a, x) = \operatorname{tr}(T|_A)$이다. $c \in A$이면 $[x, c] \in A$이고 $A$가 가환이므로 $Tc = [a, [x, c]] = 0_L$이다. 곧 $T|_A$는 영사상이고 대각합은 $0$이다. $L$이 가환이면 $A = L$로 둔다.

**6의 증명.** [[homomorphism-theorems-for-lie-algebras|리 대수의 동형 정리]]의 (5)의 (iv)에 의해 $\varphi \circ \operatorname{ad}(x) = \operatorname{ad}(\varphi(x)) \circ \varphi$이므로 $\operatorname{ad}(\varphi(x)) = \varphi \circ \operatorname{ad}(x) \circ \varphi^{-1}$이다. $y$에 대해서도 같으므로
$$
\begin{aligned}
&\operatorname{ad}(\varphi(x)) \circ \operatorname{ad}(\varphi(y)) \\
&= \varphi \circ \operatorname{ad}(x) \circ \operatorname{ad}(y) \circ \varphi^{-1}
\end{aligned}
$$
이다. 대각합의 (4)에 의해 양쪽의 대각합은 $\operatorname{Kil}_L(x, y)$와 같다. ($L'$은 $L$과 동형이므로 유한차원이다.)

**7의 증명.** $j \ne k$이고 $u \in I_j$, $v \in I_k$이면, 모든 $z \in L$에서 $[v, z] \in I_k$이고 [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (4)의 (i)에 의해 $[u, [v, z]] = 0_L$이다. 따라서 $\operatorname{Kil}_L(u, v) = 0$이다. $x = \sum_{k=1}^{r} x_k$, $y = \sum_{k=1}^{r} y_k$를 넣어 전개하면 $\operatorname{Kil}_L(x, y) = \sum_{k=1}^{r} \operatorname{Kil}_L(x_k, y_k)$이고, (4)에 의해 각 항은 $\operatorname{Kil}_{I_k}(x_k, y_k)$이다. $r = 0$이면 $L = \{0_L\}$이고 양쪽이 $0$이다.

$x \in L^\perp$인 것은 정확히 모든 $k$에서 $x_k$가 $\operatorname{Kil}_{I_k}$에 관하여 $I_k$ 전체와 직교하는 것이다. 한 방향은 $y$로 $I_k$의 원소를 넣어, 다른 방향은 위의 합의 식에서 나온다. 따라서 $L^\perp = \{0_L\}$인 것은 정확히 모든 $k$에서 $\operatorname{Kil}_{I_k}$가 비퇴화일 때이다.

**8의 증명.** $P = (p_{i,j})$, $Q = (q_{i,j}) \in M_{n \times n}(\mathbb{C})$에 대하여 $C$를 $PCQ$로 보내는 $M_{n \times n}(\mathbb{C})$ 위의 선형사상을 $T_{P,Q}$라 하자. [[matrix-over-a-ring|행렬]]은 성분으로 정해지므로 $(i, j)$ 성분만 $1$인 행렬 $E_{i,j}$ 전체는 $M_{n \times n}(\mathbb{C})$의 [[basis-over-a-field|기저]]를 이룬다. $PE_{i,j}Q$의 $(i, j)$ 성분은 $p_{i,i} q_{j,j}$이다. 이 기저에 관한 $T_{P,Q}$의 [[matrix-in-bases-over-a-field|행렬]]의 대각성분이 이것이므로
$$
\begin{aligned}
\operatorname{tr} T_{P,Q} &= \sum_{i=1}^{n} \sum_{j=1}^{n} p_{i,i} q_{j,j} \\
&= \operatorname{tr} P \operatorname{tr} Q
\end{aligned}
$$
이다. 이제
$$
\begin{aligned}
[A, [B, C]] &= ABC - ACB \\
&\quad - BCA + CBA
\end{aligned}
$$
이므로 $\operatorname{ad}(A) \circ \operatorname{ad}(B)$의 대각합은
$$
\begin{aligned}
&\operatorname{tr}(AB) \cdot n - \operatorname{tr} A \operatorname{tr} B \\
&\quad - \operatorname{tr} B \operatorname{tr} A + n \operatorname{tr}(BA)
\end{aligned}
$$
이고, $\operatorname{tr}(BA) = \operatorname{tr}(AB)$이므로([[trace-over-a-field|체 위의 대각합]]의 (3)) 첫 식을 얻는다. $\mathfrak{sl}_n(\mathbb{C})$는 $\mathfrak{gl}_n(\mathbb{C})$의 아이디얼이므로 (4)를 쓰고 $\operatorname{tr} A = \operatorname{tr} B = 0$을 넣으면 둘째 식이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 킬링 형식]
기저 $H, X, Y$([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6))에서 (8)로 계산합니다. $H^2 = I_2$이므로 $\operatorname{Kil}(H, H) = 4 \cdot 2 = 8$이고, $XY$의 대각합이 $1$이므로 $\operatorname{Kil}(X, Y) = 4$입니다. $X^2 = Y^2 = O$이고 $HX$, $HY$의 대각합은 $0$이므로 나머지 값은 모두 $0$입니다. $\alpha H + \beta X + \gamma Y$가 $H$, $Y$, $X$와 모두 직교하면 차례로 $8\alpha = 0$, $4\beta = 0$, $4\gamma = 0$이므로 이 형식은 비퇴화입니다. 그런데도 $\operatorname{Kil}(X, X) = 0$입니다.
:::

:::example[$\mathfrak{sl}_n(\mathbb{C})$의 킬링 형식은 비퇴화이다]
$A \in \mathfrak{sl}_n(\mathbb{C})$의 $(i, j)$ 성분을 $a_{i,j}$라 하고, $(j, i)$ 성분이 $a_{i,j}$의 켤레복소수인 행렬을 $B$라 합시다. $B$의 대각합은 $\operatorname{tr} A = 0$의 켤레복소수이므로 $B \in \mathfrak{sl}_n(\mathbb{C})$입니다. (8)에 의해 $\operatorname{Kil}(A, B) = 2n \operatorname{tr}(AB)$이고 $\operatorname{tr}(AB)$는 모든 $\lvert a_{i,j} \rvert^2$의 합입니다. $A \ne O$이면 이 값은 $0$이 아니므로 $A$는 직교여공간에 들지 않습니다. $n = 1$이면 $\mathfrak{sl}_1(\mathbb{C}) = \{O\}$이고 이때도 비퇴화입니다.
:::

:::counterexample[부분 리 대수의 킬링 형식이 제한과 다른 경우]
$L = \mathfrak{sl}_2(\mathbb{C})$와 $M = \operatorname{span}_{\mathbb{C}}(H)$를 봅시다. $M$은 부분 리 대수이고 $1$차원이라 가환이므로 (5)에 의해 $\operatorname{Kil}_M(H, H) = 0$입니다. 그러나 $\operatorname{Kil}_L(H, H) = 8$입니다. $M$이 아이디얼이 아니므로 (4)를 쓸 수 없습니다.
:::

:::counterexample[가환이 아닌데 킬링 형식이 영인 경우]
기저 $p, q, z$에서 $[p, q] = z$이고 $z$와의 괄호가 모두 $0$인 $3$차원 리 대수를 봅시다. 모든 $\operatorname{ad}(x)$는 $p$, $q$를 $\operatorname{span}_{\mathbb{C}}(z)$로, $z$를 $0$으로 보내므로 둘을 합성하면 영사상입니다. 따라서 킬링 형식의 모든 값이 $0$이지만 이 리 대수는 가환이 아닙니다. (5)의 마지막 문장의 역은 성립하지 않습니다.
:::

:::counterexample[불변이 아닌 대칭 쌍선형 범함수]
$[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수에 $b(x, x) = b(y, y) = 1$, $b(x, y) = b(y, x) = 0$인 쌍선형 범함수를 줍시다. $b$는 대칭이고 비퇴화이지만 $b([x, y], y) = b(y, y) = 1$이고 $b(x, [y, y]) = 0$이므로 불변이 아닙니다. 이 리 대수의 킬링 형식은 다릅니다. $\operatorname{ad}(x)$는 $x$를 $0$으로, $y$를 $y$로 보내고 $\operatorname{ad}(y)$는 $x$를 $-y$로, $y$를 $0$으로 보내므로 $\operatorname{Kil}(x, x) = 1$이고 $\operatorname{Kil}(x, y) = \operatorname{Kil}(y, y) = 0$입니다. 이것은 불변이고 비퇴화가 아닙니다.
:::

## 확인 질문

:::check[$b$가 비퇴화이면 모든 부분공간 $W$에서 $W \cap W^\perp$는 영벡터뿐인가?]
아닙니다. $\mathfrak{sl}_2(\mathbb{C})$의 킬링 형식은 비퇴화이고 $W = \operatorname{span}_{\mathbb{C}}(X)$의 직교여공간은 $\operatorname{span}_{\mathbb{C}}(H, X)$입니다. 차원은 $1 + 2 = 3$으로 맞지만 $W \subseteq W^\perp$입니다. 내적이라면 영벡터가 아닌 $x$에서 $b(x, x) > 0$이어서 이런 일이 없습니다.
:::

:::check[$\mathfrak{gl}_n(\mathbb{C})$의 킬링 형식에 관한 $\mathfrak{gl}_n(\mathbb{C})$ 자신의 직교여공간은 무엇인가?]
스칼라행렬 $cI_n$ 전체입니다. $\operatorname{tr} A = nc$인 $c$를 잡으면 (8)의 식은 $2n \operatorname{tr}((A - cI_n)B)$로 쓸 수 있습니다. $A - cI_n$의 $(i, j)$ 성분이 $0$이 아니면 $B = E_{j,i}$에서 이 값이 $0$이 아니므로, 모든 $B$에서 $0$이 되는 것은 정확히 $A = cI_n$일 때입니다. 스칼라행렬은 이 리 대수의 중심이고, (5)와도 맞습니다.
:::
