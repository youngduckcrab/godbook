---
title: 콤팩트하게 들어가는 공간의 고윳값
title_en: Eigenvalues of a Compactly Embedded Form
aliases: [형식의 고윳값, 고유계, 약한 고윳값 문제, 레일리 몫의 최솟값, eigenvalues of a form, eigensystem of a form, weak eigenvalue problem, discrete spectral theorem]
kind: theorem
field: functional-analysis
msc: ["47A75", "46C05", "47B07"]
level: undergrad
summary: 가분 힐베르트 공간 V 가 다른 힐베르트 공간으로 단사 콤팩트 작용소를 통해 들어가면, V 위의 대칭이고 강압적인 형식의 고윳값은 크기순으로 늘어놓을 수 있고, V 가 무한차원이면 무한히 커진다. 고유벡터로 두 공간의 벡터를 함께 펼칠 수 있고, 고윳값은 몫의 최솟값으로 나타난다.
requires: [normed-space, hilbert-space, banach-space, lax-milgram-theorem, inner-product-space, bounded-linear-operator, space-of-bounded-operators, compact-operator, separable-normed-space, hilbert-space-adjoint, self-adjoint-operator, spectral-theorem-for-compact-self-adjoint-operators, orthonormal-family, orthonormal-basis-of-a-hilbert-space, sum-of-nonnegative-terms-over-a-set, absolutely-summable-scalar-function, linear-maps-over-a-field, eigenvalue-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, finite-set, number-of-elements-is-unique, natural-numbers-are-infinite, sequence-in-a-space, lp-space-on-a-set, operators-on-sequence-spaces, finitely-supported-and-null-functions]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 4 Discrete spectral theorem, Hypotheses (pp.28–29), Theorem 4.1 (p.29)과 증명 (pp.30–32)"
    checked: original
    note: "출처는 두 공간이 무한차원이고 작은 공간의 상이 큰 공간에서 조밀하다고 가정한다. 이 항목은 조밀하다는 가정을 두지 않아 ι(V) 의 폐포에서 펼치고, V 가 유한차원인 경우도 함께 다룬다. 출처의 증명은 큰 공간 위의 작용소 B 에 콤팩트 자기수반작용소의 스펙트럼 정리를 쓰고, 이 항목은 작은 공간 V 위의 작용소 ι*ι 에 쓴다. 출처의 γ_j, u_j 가 이 항목의 λ_k, e_k 이다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 9 Variational characterizations of eigenvalues, 식 (9.1), (9.3) (p.52)과 증명 (pp.52–53)"
    checked: original
    note: "식 (9.1)이 (5)의 (i)에서 k = 1 인 경우이고, 출처도 고유벡터로 펼친 식 (9.3)에서 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. $V$와 $H$는 $\mathbb{R}$ 위의 [[hilbert-space|힐베르트 공간]]이고, $V \ne \{0_V\}$이며 $V$는 [[separable-normed-space|가분]]이다. $\iota : V \to H$는 단사인 [[compact-operator|콤팩트 작용소]]이다. $a : V \times V \to \mathbb{R}$은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 뜻으로 유계인 반쌍선형 형식이고(스칼라가 실수이므로 두 자리 각각에 대하여 선형이다), 양의 실수 $c$가 있어 모든 $v, w \in V$에서
$$
\begin{gathered}
a(v, w) = a(w, v), \\
a(v, v) \ge c\, \lVert v \rVert_V^2
\end{gathered}
$$
이라 하자. 순서 없는 합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]], $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다.

**고윳값.** 실수 $\lambda$에 대하여
$$
\begin{aligned}
E_\lambda = \{e \in V : {}&\text{모든 } v \in V \text{에서} \\
&a(v, e) = \lambda\, \langle \iota v, \iota e \rangle_H\}
\end{aligned}
$$
로 둔다. $E_\lambda$는 $V$의 부분공간이다. $\lambda$가 $(a, \iota)$의 **고윳값**인 것은 정확히 $E_\lambda \ne \{0_V\}$일 때이고, 이때 $E_\lambda$를 $\lambda$의 **고유공간**, $E_\lambda$의 $0_V$가 아닌 원소를 **고유벡터**라 한다.

**고유계.** $V$가 무한차원이면 $I = \mathbb{N}$, $V$의 [[dimension-over-a-field|차원]]이 $\dim V = d$이면 $I = \{1, \dots, d\}$로 둔다. 실수의 족 $(\lambda_k)_{k \in I}$와 $V$의 벡터의 족 $(e_k)_{k \in I}$가 $(a, \iota)$의 **고유계**(eigensystem)인 것은 정확히 다음 네 조건이 성립할 때이다.

- (가) $k, l \in I$이면 $\langle \iota e_k, \iota e_l \rangle_H$는 $k = l$일 때 $1$이고 $k \ne l$일 때 $0$이다.
- (나) 모든 $k \in I$와 $v \in V$에서 $a(v, e_k) = \lambda_k\, \langle \iota v, \iota e_k \rangle_H$이다.
- (다) $k, l \in I$이고 $k \le l$이면 $\lambda_k \le \lambda_l$이다.
- (라) $v \in V$이고 모든 $k \in I$에서 $\langle \iota v, \iota e_k \rangle_H = 0$이면 $v = 0_V$이다.

다음이 성립한다. (2)–(6)에서 $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$는 아무 고유계이고, $v \in V$와 $k \in I$에 대하여 $c_k(v) = \langle \iota v, \iota e_k \rangle_H$로 쓴다.

1. (존재) $(a, \iota)$의 고유계가 있다. $(a, \iota)$의 고윳값은 모두 양수이고, 고유계의 $\lambda_k$는 모두 고윳값이다. $I = \mathbb{N}$이면 모든 고유계에서 $(\lambda_k)$는 무한히 커진다. 곧 실수 $r$마다 $\lambda_k \le r$인 $k$는 유한 개이다.
2. (고윳값의 목록과 중복도) 실수 $\lambda$가 고윳값인 것은 정확히 $\lambda_k = \lambda$인 $k \in I$가 있을 때이다. 이때 그런 $k$는 정확히 $\dim E_\lambda$개이고, 그 $k$들의 $e_k$는 $E_\lambda$의 기저이다. 특히 $E_\lambda$는 유한차원이다. 따라서 $(\lambda_k)_{k \in I}$는 $a$와 $\iota$만으로 정해지고 고유계를 어떻게 잡아도 같다.
3. (펼치기) $v, w \in V$이면
   $$
   \begin{aligned}
   v &= \sum_{k \in I} c_k(v)\, e_k, \\
   \iota v &= \sum_{k \in I} c_k(v)\, \iota e_k
   \end{aligned}
   $$
   이다. 앞의 것은 $V$의 순서 없는 합이고 뒤의 것은 $H$의 순서 없는 합이다. 또
   $$
   \begin{aligned}
   a(v, w) &= \sum_{k \in I} \lambda_k\, c_k(v)\, c_k(w), \\
   a(v, v) &= \sum_{k \in I} \lambda_k\, c_k(v)^2, \\
   \lVert \iota v \rVert_H^2 &= \sum_{k \in I} c_k(v)^2
   \end{aligned}
   $$
   이다. $\{\iota e_k : k \in I\}$는 $\iota(V)$의 폐포의 정규직교 기저이고, $\{\lambda_k^{-1/2} e_k : k \in I\}$는 $a$를 내적으로 준 힐베르트 공간 $V$의 정규직교 기저이다. $I = \mathbb{N}$이면 위의 합들은 모두 급수의 합 $\sum_{k=1}^{\infty}$로 읽어도 된다.
4. (계수의 판정)
   - (i) 실수의 족 $(t_k)_{k \in I}$에 대하여 $t_k e_k$의 순서 없는 합이 $V$에 있는 것은 정확히 $\sum_{k \in I} \lambda_k t_k^2 < \infty$일 때이다. 그 합을 $v$라 하면 모든 $k$에서 $c_k(v) = t_k$이다.
   - (ii) $h$가 $\iota(V)$의 폐포의 원소라 하자. $h \in \iota(V)$인 것은 정확히
     $$
     \sum_{k \in I} \lambda_k\, \langle h, \iota e_k \rangle_H^2 < \infty
     $$
     일 때이다. 이때 $h = \iota v$인 $v$는 $\sum_{k \in I} \langle h, \iota e_k \rangle_H\, e_k$이다.
5. (몫의 최솟값) $k \in I$라 하고
   $$
   \begin{aligned}
   &W_k = \{v \in V : \\
   &\quad j < k \text{인 모든 } j \in I \text{에서} \\
   &\quad c_j(v) = 0\}
   \end{aligned}
   $$
   으로 둔다. $W_1 = V$이다.
   - (i) 모든 $v \in W_k$에서 $a(v, v) \ge \lambda_k\, \lVert \iota v \rVert_H^2$이고, 등호가 성립하는 것은 정확히 $v \in E_{\lambda_k}$일 때이다. 따라서
     $$
     \begin{aligned}
     &\lambda_k = \min\Bigl\{\frac{a(v, v)}{\lVert \iota v \rVert_H^2} : \\
     &\qquad v \in W_k,\ v \ne 0_V\Bigr\}
     \end{aligned}
     $$
     이고, 최솟값은 $e_k$에서 나온다. 특히 모든 $v \in V$에서 $a(v, v) \ge \lambda_1\, \lVert \iota v \rVert_H^2$이고, $v \ne 0_V$일 때 등호가 성립하는 것은 정확히 $v$가 $\lambda_1$의 고유벡터일 때이다.
   - (ii) $v$가 $e_1, \dots, e_k$의 생성의 원소이면 $a(v, v) \le \lambda_k\, \lVert \iota v \rVert_H^2$이다.
6. (방정식의 풀이) $\mu$가 실수이고 $h \in H$라 하자. $u \in V$에 대한 조건
   $$
   \begin{aligned}
   &a(v, u) - \mu\, \langle \iota v, \iota u \rangle_H \\
   &\quad = \langle \iota v, h \rangle_H \quad (v \in V)
   \end{aligned}
   $$
   를 생각한다.
   - (i) $u$가 이 조건을 만족하는 것은 정확히 모든 $k \in I$에서 $(\lambda_k - \mu)\, c_k(u) = \langle h, \iota e_k \rangle_H$일 때이다.
   - (ii) $\mu$가 고윳값이 아니면 조건을 만족하는 $u$는 정확히 하나이고
     $$
     u = \sum_{k \in I} \frac{\langle h, \iota e_k \rangle_H}{\lambda_k - \mu}\, e_k
     $$
     이다.
   - (iii) $\mu$가 고윳값이면, 조건을 만족하는 $u$가 있는 것은 정확히 모든 $e \in E_\mu$에서 $\langle h, \iota e \rangle_H = 0$일 때이다. 이때 (ii)의 합을 $\lambda_k \ne \mu$인 $k$에서만 취한 것을 $u_0$이라 하면, 조건을 만족하는 $u$ 전체의 집합은 $\{u_0 + e : e \in E_\mu\}$이다.
:::

:::english
The scalars are real. $V$ and $H$ are Hilbert spaces over $\mathbb{R}$, $V \ne \{0_V\}$, and $V$ is separable. $\iota : V \to H$ is an injective compact operator. $a : V \times V \to \mathbb{R}$ is a bounded sesquilinear form in the sense of the entry on the Lax–Milgram theorem (since the scalars are real, it is linear in each slot), and there is a positive real number $c$ such that, for all $v, w \in V$,
$$
\begin{gathered}
a(v, w) = a(w, v), \\
a(v, v) \ge c\, \lVert v \rVert_V^2.
\end{gathered}
$$
Unordered sums are as in the entry on orthonormal sets and unordered sums, orthonormal bases are as in the entry on orthonormal bases of a Hilbert space, and sums of nonnegative terms are as in the entry on sums of nonnegative terms over a set.

**Eigenvalues.** For a real number $\lambda$ put
$$
\begin{aligned}
E_\lambda = \{e \in V : {}&a(v, e) = \lambda\, \langle \iota v, \iota e \rangle_H \\
&\text{for all } v \in V\}.
\end{aligned}
$$
$E_\lambda$ is a subspace of $V$. The number $\lambda$ is an **eigenvalue** of $(a, \iota)$ exactly when $E_\lambda \ne \{0_V\}$; then $E_\lambda$ is called the **eigenspace** of $\lambda$, and the elements of $E_\lambda$ other than $0_V$ are called **eigenvectors**.

**Eigensystems.** Put $I = \mathbb{N}$ if $V$ is infinite-dimensional, and $I = \{1, \dots, d\}$ if $\dim V = d$. A family $(\lambda_k)_{k \in I}$ of real numbers and a family $(e_k)_{k \in I}$ of vectors of $V$ form an **eigensystem** of $(a, \iota)$ exactly when the following four conditions hold.

- (a) For $k, l \in I$, the number $\langle \iota e_k, \iota e_l \rangle_H$ is $1$ if $k = l$ and $0$ if $k \ne l$.
- (b) $a(v, e_k) = \lambda_k\, \langle \iota v, \iota e_k \rangle_H$ for all $k \in I$ and $v \in V$.
- (c) If $k, l \in I$ and $k \le l$, then $\lambda_k \le \lambda_l$.
- (d) If $v \in V$ and $\langle \iota v, \iota e_k \rangle_H = 0$ for all $k \in I$, then $v = 0_V$.

The following hold. In (2)–(6), $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$ is any eigensystem, and we write $c_k(v) = \langle \iota v, \iota e_k \rangle_H$ for $v \in V$ and $k \in I$.

1. (Existence) There is an eigensystem of $(a, \iota)$. All eigenvalues of $(a, \iota)$ are positive, and all the $\lambda_k$ of an eigensystem are eigenvalues. If $I = \mathbb{N}$, then in every eigensystem $(\lambda_k)$ grows without bound; that is, for each real number $r$ there are only finitely many $k$ with $\lambda_k \le r$.
2. (The list of eigenvalues and multiplicities) A real number $\lambda$ is an eigenvalue exactly when $\lambda_k = \lambda$ for some $k \in I$. In that case there are exactly $\dim E_\lambda$ such $k$, and the vectors $e_k$ for these $k$ form a basis of $E_\lambda$. In particular $E_\lambda$ is finite-dimensional. Hence $(\lambda_k)_{k \in I}$ is determined by $a$ and $\iota$ alone and is the same for every choice of eigensystem.
3. (Expansion) For $v, w \in V$,
   $$
   \begin{aligned}
   v &= \sum_{k \in I} c_k(v)\, e_k, \\
   \iota v &= \sum_{k \in I} c_k(v)\, \iota e_k.
   \end{aligned}
   $$
   The first is an unordered sum in $V$ and the second is an unordered sum in $H$. Moreover
   $$
   \begin{aligned}
   a(v, w) &= \sum_{k \in I} \lambda_k\, c_k(v)\, c_k(w), \\
   a(v, v) &= \sum_{k \in I} \lambda_k\, c_k(v)^2, \\
   \lVert \iota v \rVert_H^2 &= \sum_{k \in I} c_k(v)^2.
   \end{aligned}
   $$
   $\{\iota e_k : k \in I\}$ is an orthonormal basis of the closure of $\iota(V)$, and $\{\lambda_k^{-1/2} e_k : k \in I\}$ is an orthonormal basis of the Hilbert space $V$ with $a$ as its inner product. If $I = \mathbb{N}$, all the sums above may also be read as sums of series $\sum_{k=1}^{\infty}$.
4. (Tests by coefficients)
   - (i) For a family $(t_k)_{k \in I}$ of real numbers, the unordered sum of the $t_k e_k$ exists in $V$ exactly when $\sum_{k \in I} \lambda_k t_k^2 < \infty$. If $v$ is this sum, then $c_k(v) = t_k$ for all $k$.
   - (ii) Let $h$ be an element of the closure of $\iota(V)$. We have $h \in \iota(V)$ exactly when
     $$
     \sum_{k \in I} \lambda_k\, \langle h, \iota e_k \rangle_H^2 < \infty.
     $$
     In that case the $v$ with $h = \iota v$ is $\sum_{k \in I} \langle h, \iota e_k \rangle_H\, e_k$.
5. (The minimum of the quotient) Let $k \in I$ and put
   $$
   \begin{aligned}
   W_k = \{v \in V : {}&c_j(v) = 0 \text{ for all } \\
   &j \in I \text{ with } j < k\}.
   \end{aligned}
   $$
   We have $W_1 = V$.
   - (i) For all $v \in W_k$ we have $a(v, v) \ge \lambda_k\, \lVert \iota v \rVert_H^2$, with equality exactly when $v \in E_{\lambda_k}$. Hence
     $$
     \begin{aligned}
     &\lambda_k = \min\Bigl\{\frac{a(v, v)}{\lVert \iota v \rVert_H^2} : \\
     &\qquad v \in W_k,\ v \ne 0_V\Bigr\},
     \end{aligned}
     $$
     and the minimum is attained at $e_k$. In particular $a(v, v) \ge \lambda_1\, \lVert \iota v \rVert_H^2$ for all $v \in V$, and for $v \ne 0_V$ equality holds exactly when $v$ is an eigenvector of $\lambda_1$.
   - (ii) If $v$ is an element of the span of $e_1, \dots, e_k$, then $a(v, v) \le \lambda_k\, \lVert \iota v \rVert_H^2$.
6. (Solving the equation) Let $\mu$ be a real number and $h \in H$. Consider the condition
   $$
   \begin{aligned}
   &a(v, u) - \mu\, \langle \iota v, \iota u \rangle_H \\
   &\quad = \langle \iota v, h \rangle_H \quad (v \in V)
   \end{aligned}
   $$
   on $u \in V$.
   - (i) $u$ satisfies this condition exactly when $(\lambda_k - \mu)\, c_k(u) = \langle h, \iota e_k \rangle_H$ for all $k \in I$.
   - (ii) If $\mu$ is not an eigenvalue, there is exactly one $u$ satisfying the condition, namely
     $$
     u = \sum_{k \in I} \frac{\langle h, \iota e_k \rangle_H}{\lambda_k - \mu}\, e_k.
     $$
   - (iii) If $\mu$ is an eigenvalue, there is a $u$ satisfying the condition exactly when $\langle h, \iota e \rangle_H = 0$ for all $e \in E_\mu$. In that case let $u_0$ be the sum in (ii) taken only over the $k$ with $\lambda_k \ne \mu$; then the set of all $u$ satisfying the condition is $\{u_0 + e : e \in E_\mu\}$.
:::

## 직관

대칭행렬의 고윳값은 이차식을 길이의 제곱으로 나눈 몫으로 찾을 수 있습니다. 몫이 가장 작은 방향이 첫 고유벡터이고, 그 방향과 직교하는 벡터 가운데 몫이 가장 작은 것이 다음 고유벡터입니다. 이 정리는 같은 일을 무한차원에서 합니다. 이때 벡터를 재는 자가 둘입니다. 하나는 $V$의 자 $a(v, v)$이고, 다른 하나는 $H$의 자 $\lVert \iota v \rVert_H^2$입니다. $V$의 벡터를 $H$의 벡터로 보는 방법이 $\iota$입니다.

무한차원에서 걱정되는 것은 몫을 점점 작게 하는 벡터들이 어디로도 모이지 않는 일입니다. $\iota$가 콤팩트 작용소라는 가정이 이것을 막습니다. $V$의 유계인 집합은 $H$의 자로 재면 유한 개의 작은 공으로 덮입니다. 그래서 $V$의 자로 잰 크기는 한 상수 이하인데 $H$의 자로는 서로 일정한 거리 이상 떨어진 벡터가 무한히 많을 수 없습니다. 고유벡터들은 $H$의 자로 서로 떨어져 있으므로, $V$가 무한차원이면 그 $V$의 자의 값인 고윳값이 무한히 커집니다.

증명에서는 두 자의 관계를 작용소 하나로 옮깁니다. $a$를 $V$의 새 내적으로 삼으면 $\langle \iota v, \iota w \rangle_H = a(v, Tw)$인 작용소 $T$가 있고, $T$는 콤팩트 작용소이고 자기수반입니다. $T$의 고윳값을 뒤집은 수가 $(a, \iota)$의 고윳값입니다. $V$가 무한차원이면 $T$의 고윳값은 $0$으로 가고, 그 역수는 무한히 커집니다.

## 증명

:::idea
$a$를 내적으로 준 $V$에서 $T = \iota^*\iota$에 콤팩트 자기수반작용소의 스펙트럼 정리를 쓴다. 고윳값 $\mu_n > 0$이 $0$으로 가므로 큰 것부터 번호를 다시 매길 수 있고, $\lambda_k$는 그 역수이다. (2)–(6)은 고유계가 $a$를 내적으로 준 $V$의 정규직교 기저를 준다는 것에서 계산으로 나온다.
:::

:::hint
$a$를 $V$의 내적으로 삼으면 무엇이 변하고 무엇이 그대로인가? 모든 $v$에서 $a(v, Tw) = \langle \iota v, \iota w \rangle_H$인 $T$를 $\iota$의 수반작용소로 나타내 보라.
:::

:::hint
$e \in E_\lambda$라는 조건을 $T$로 쓰면 $e = \lambda Te$이다. $\lambda = 0$일 수 있는가?
:::

:::hint
(2)–(6)에서는 $v$를 계수 $c_k(v)$로 바꾸어 생각하라. 조건마다 번호 $k$ 하나에 대한 식이 된다.
:::

:::proof
$a$가 상수 $C$로 유계라 하자. 순서 없는 합의 번호를 전단사로 옮겨도 합이 같다는 것과, 번호 집합이 $\mathbb{N}$이면 순서 없는 합이 급수의 합이라는 것은 정규직교 집합과 순서 없는 합의 (1)의 (iii), (iv)이다.

**준비: $a$를 내적으로 준 공간.** 가정에 의해 $a$는 벡터공간 $V$ 위의 [[inner-product-space|내적]]이다. 이 내적을 준 $V$를 $V_a$라 하고 그 노름을 $\lVert v \rVert_a = a(v, v)^{1/2}$로 쓰면
$$
c\, \lVert v \rVert_V^2 \le \lVert v \rVert_a^2 \le C\, \lVert v \rVert_V^2
$$
이다. $V \ne \{0_V\}$이므로 $C > 0$이다. 곧 두 노름은 동치이고, $V$에서와 $V_a$에서 수렴과 연속, 순서 없는 합은 같은 뜻이다. [[banach-space|바나흐 공간]]의 (6)에 의해 $V_a$는 힐베르트 공간이다. 항등함수 $V \to V_a$가 연속인 전사이므로 가분 거리공간과 가분 노름공간의 (3)의 (i)에 의해 $V_a$는 가분이고, $\iota$는 유계인 항등함수 $V_a \to V$와 콤팩트 작용소 $\iota$의 합성이므로 콤팩트 작용소 $V_a \to H$이다.

$\iota : V_a \to H$의 수반작용소를 $\iota^*$라 하고 $T = \iota^*\iota \in \mathscr{L}(V_a)$라 하자. [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 정의에 의해 모든 $v, w \in V$에서
$$
a(v, Tw) = \langle \iota v, \iota w \rangle_H
$$
이다. $T$는 콤팩트 작용소의 (3)에 의해 콤팩트 작용소이고, [[self-adjoint-operator|자기수반작용소]]의 (3)에 의해 자기수반이며 $a(Tv, v) = \lVert \iota v \rVert_H^2$이다. $\iota$가 단사이므로 $v \ne 0_V$이면 이 수는 양수이다.

$\lambda \in \mathbb{R}$이고 $e \in V$이면, $e \in E_\lambda$라는 것은 모든 $v$에서 $a(v, e) = a(v, \lambda Te)$라는 것이다. 곧 $e \in E_\lambda$인 것은 정확히 $e = \lambda Te$일 때이다. 특히 $E_0 = \{0_V\}$이다. 또 $e \in E_\lambda$이고 $e \ne 0_V$이면 $a(e, e) = \lambda\, \lVert \iota e \rVert_H^2$이고 $a(e, e) > 0$, $\lVert \iota e \rVert_H^2 > 0$이므로 $\lambda > 0$이다. 곧 고윳값은 모두 양수이다.

**(1)의 존재.** $V$가 무한차원이면 [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (6)의 (iv)에 의해, 모든 원소가 $T$의 [[eigenvalue-over-a-field|고유벡터]]인 $V_a$의 정규직교 기저 $B$와 전단사 $b : \mathbb{N} \to B$가 있고, $Tb(n) = \mu_n b(n)$이라 하면 $(\mu_n)$은 $0$으로 수렴한다. $\dim V = d$이면 그 정리의 (6)의 (iii)에 의해 그런 기저 $B$가 있고, 힐베르트 공간의 정규직교 기저의 (4)의 (ii)에 의해 $B$의 원소는 $d$개이므로 전단사 $b : \{1, \dots, d\} \to B$가 있다. 어느 경우에나 $b : I \to B$이고 $Tb(n) = \mu_n b(n)$이며
$$
\begin{aligned}
\mu_n &= a(Tb(n), b(n)) \\
&= \lVert \iota b(n) \rVert_H^2 > 0
\end{aligned}
$$
이다.

$\mu_n$이 큰 것부터 번호를 다시 매긴다. $n, m \in I$에 대하여 $\mu_n > \mu_m$이거나, $\mu_n = \mu_m$이고 $n < m$일 때 $n$이 $m$보다 앞선다고 하자. 서로 다른 $n$, $m$은 정확히 하나가 다른 것보다 앞서고, $n$이 $m$보다 앞서고 $m$이 $l$보다 앞서면 $n$은 $l$보다 앞선다. $m$ 자신과 $m$보다 앞서는 $n$의 집합을 $A_m$이라 하자. $A_m$의 모든 $n$에서 $\mu_n \ge \mu_m > 0$이고, $I = \mathbb{N}$이면 $(\mu_n)$이 $0$으로 수렴하므로 $A_m$은 유한집합이다. $I$가 유한집합이면 당연히 그렇다. $A_m$의 [[number-of-elements-is-unique|원소의 개수]]를 $\kappa(m)$이라 하자. $n$이 $m$보다 앞서면 $A_n \subseteq A_m$이고 $m \notin A_n$이므로 $\kappa(n) < \kappa(m)$이다. 따라서 $\kappa$는 단사이다. 또 $\kappa$는 원소가 $\kappa(m)$개인 $A_m$을 $\{1, \dots, \kappa(m)\}$으로 보내는 단사이므로, $\kappa(m)$ 이하의 자연수는 모두 $\kappa$의 값이다. 그래서 $I = \{1, \dots, d\}$이면 $\kappa$의 값의 집합은 원소가 $d$개인 $\{1, \dots, d\}$이고, $I = \mathbb{N}$이면 $\mathbb{N}$은 [[natural-numbers-are-infinite|무한집합]]이므로 값의 집합도 무한집합이고, 따라서 $\mathbb{N}$이다. 곧 $\kappa : I \to I$는 전단사이다.

$\rho$를 $\kappa$의 역함수라 하고
$$
\begin{gathered}
\lambda_k = \mu_{\rho(k)}^{-1}, \\
e_k = \lambda_k^{1/2}\, b(\rho(k))
\end{gathered}
$$
로 둔다. 네 조건을 확인한다. $Te_k = \lambda_k^{-1} e_k$이므로 $e_k = \lambda_k Te_k$이고 $e_k \in E_{\lambda_k}$이다. 이것이 (나)이다.
$$
\begin{aligned}
&\langle \iota e_k, \iota e_l \rangle_H = a(e_k, Te_l) \\
&\quad = \lambda_k^{1/2} \lambda_l^{-1/2} \\
&\qquad \cdot a\bigl(b(\rho(k)), b(\rho(l))\bigr)
\end{aligned}
$$
은 $k = l$이면 $1$이고 $k \ne l$이면 $0$이므로 (가)가 성립한다. $k < l$이면 $\rho(k)$가 $\rho(l)$보다 앞서므로 $\mu_{\rho(k)} \ge \mu_{\rho(l)}$이고 (다)가 성립한다. 모든 $k$에서 $\langle \iota v, \iota e_k \rangle_H = 0$이면 $a(v, e_k) = 0$이므로 $v$는 $B$의 모든 원소와 $V_a$에서 직교하고, 힐베르트 공간의 정규직교 기저의 (1)의 (b)에 의해 $v = 0_V$이다. 이것이 (라)이다.

**고유계가 주는 정규직교 기저.** 이제 $(\lambda_k)$, $(e_k)$가 아무 고유계라 하자. (가)에 의해 $e_k \ne 0_V$이고 (나)에 의해 $e_k \in E_{\lambda_k}$이므로 $\lambda_k$는 고윳값이고 양수이다. $g_k = \lambda_k^{-1/2} e_k$로 두면 (나)에 의해 모든 $v \in V$에서
$$
a(v, g_k) = \lambda_k^{1/2}\, c_k(v)
$$
이다. 여기에 $v = g_l$을 넣으면 $c_k(g_l) = \lambda_l^{-1/2} \langle \iota e_l, \iota e_k \rangle_H$이므로, (가)에 의해 $a(g_l, g_k)$는 $k = l$이면 $1$이고 $k \ne l$이면 $0$이다. 곧 $k$를 $g_k$로 보내는 함수는 단사이고 $G = \{g_k : k \in I\}$는 $V_a$의 정규직교 집합이다. $v$가 $V_a$에서 $G$와 직교하면 모든 $k$에서 $c_k(v) = 0$이므로 (라)에 의해 $v = 0_V$이다. 따라서 $G$는 $V_a$의 정규직교 기저이다. 또 $e_k = \lambda_k Te_k$이므로 $Tg_k = \lambda_k^{-1} g_k$이다.

$I = \mathbb{N}$이면 스펙트럼 정리의 (6)의 (iv)를 전단사 $k \in \mathbb{N}$, $g_k \in G$에 써서 $(\lambda_k^{-1})$이 $0$으로 수렴함을 얻는다. 실수 $r > 0$에 대하여 $\lambda_k \le r$이면 $\lambda_k^{-1} \ge r^{-1}$이므로 그런 $k$는 유한 개이고, $r \le 0$이면 그런 $k$는 없다. (1)이 증명되었다.

**(3).** $v \in V$이면 힐베르트 공간의 정규직교 기저의 (1)의 (d)에 의해 $V_a$에서
$$
\begin{aligned}
v &= \sum_{k \in I} a(v, g_k)\, g_k \\
&= \sum_{k \in I} c_k(v)\, e_k
\end{aligned}
$$
이고, 이것은 $V$에서도 순서 없는 합이다. 그 (2)의 파스발 항등식에 의해 $a(v, w) = \sum_{k \in I} a(v, g_k)\, a(w, g_k) = \sum_{k \in I} \lambda_k c_k(v) c_k(w)$이고, $w = v$로 두면 $a(v, v)$의 식이다. 정규직교 집합과 순서 없는 합의 (1)의 (ii)를 유계 작용소 $\iota$에 쓰면 $\iota v$의 식을 얻는다.

(가)에 의해 $\{\iota e_k : k \in I\}$는 $H$의 정규직교 집합이다. $M$을 $\iota(V)$의 폐포라 하자. $\iota(V)$의 모든 벡터는 방금 얻은 식에 의해 $\{\iota e_k\}$의 생성의 폐포에 들고, $\iota e_k \in \iota(V)$이므로 $\{\iota e_k\}$의 생성은 $M$에서 조밀하다. 곧 $\{\iota e_k\}$는 힐베르트 공간 $M$의 정규직교 기저이고, 그 (1)의 (e)에 의해 $\lVert \iota v \rVert_H^2 = \sum_{k \in I} c_k(v)^2$이다.

**(2).** $\lambda \in \mathbb{R}$이고 $e \in V$라 하자. $e \in E_\lambda$이면 모든 $k$에서
$$
\begin{aligned}
\lambda\, c_k(e) &= \lambda\, \langle \iota e_k, \iota e \rangle_H = a(e_k, e) \\
&= a(e, e_k) = \lambda_k\, c_k(e)
\end{aligned}
$$
이므로 $(\lambda_k - \lambda)\, c_k(e) = 0$이다. 거꾸로 모든 $k$에서 $(\lambda_k - \lambda)\, c_k(e) = 0$이면 (3)에 의해 모든 $v$에서
$$
\begin{aligned}
a(v, e) &= \sum_{k \in I} \lambda_k\, c_k(v)\, c_k(e) \\
&= \lambda \sum_{k \in I} c_k(v)\, c_k(e) \\
&= \lambda\, \langle \iota v, \iota e \rangle_H
\end{aligned}
$$
이므로 $e \in E_\lambda$이다. 마지막 등식은 $M$에서의 파스발 항등식이다. 그러므로
$$
\begin{aligned}
E_\lambda = \{e \in V : {}&\lambda_k \ne \lambda \text{인 모든 } k \\
&\text{에서 } c_k(e) = 0\}
\end{aligned}
$$
이다. $J = \{k \in I : \lambda_k = \lambda\}$라 하자. (1)에 의해 $J$는 유한집합이다($I$가 유한집합이면 당연하다). (3)에 의해 $E_\lambda$의 원소는 $\sum_{k \in J} c_k(e)\, e_k$이고, $k \in J$이면 $e_k \in E_\lambda$이며, (가)에 의해 $e_k$들은 일차독립이다. 따라서 $k \in J$인 $e_k$들은 $E_\lambda$의 기저이고 $\dim E_\lambda$는 $J$의 원소의 개수이다. $E_\lambda \ne \{0_V\}$인 것은 정확히 $J \ne \emptyset$일 때이다.

실수 $r$에 대하여 $\lambda_k \le r$인 $k \in I$의 개수를 $N(r)$이라 하자. $N(r)$은 $r$ 이하인 고윳값 $\lambda$의 $\dim E_\lambda$를 모두 더한 수이므로 $a$와 $\iota$만으로 정해진다. (다)에 의해 $\lambda_k \le r$인 $k$의 집합은 $\{1, \dots, N(r)\}$이다. 곧 $\lambda_k \le r$인 것은 정확히 $k \le N(r)$일 때이므로, $\lambda_k$는 $N(r) \ge k$인 가장 작은 $r$이고 고유계를 어떻게 잡아도 같다.

**(4).** (i) $t_k e_k = \lambda_k^{1/2} t_k\, g_k$이다. 힐베르트 공간의 정규직교 기저의 (3)을 $V_a$와 $G$에 쓰면, 순서 없는 합이 있는 것은 정확히 $\sum_{k \in I} \lambda_k t_k^2 < \infty$일 때이고, 이때 $\lambda_k^{1/2} t_k = a(v, g_k) = \lambda_k^{1/2} c_k(v)$이므로 $c_k(v) = t_k$이다.

(ii) $t_k = \langle h, \iota e_k \rangle_H$라 하자. $h = \iota v$이면 $t_k = c_k(v)$이므로 (3)에 의해 $\sum_{k \in I} \lambda_k t_k^2 = a(v, v) < \infty$이고 $v = \sum_{k \in I} t_k e_k$이다. 거꾸로 $\sum_{k \in I} \lambda_k t_k^2 < \infty$이면 (i)에 의해 $v = \sum_{k \in I} t_k e_k$가 $V$에 있고 $\iota v = \sum_{k \in I} t_k\, \iota e_k$이다. $h \in M$이고 $\{\iota e_k\}$가 $M$의 정규직교 기저이므로 오른쪽은 $h$이다.

**(5).** (i) $v \in W_k$이면 $j < k$인 $j$에서 $c_j(v) = 0$이므로 (3)에 의해
$$
\begin{aligned}
&a(v, v) - \lambda_k\, \lVert \iota v \rVert_H^2 \\
&\quad = \sum_{j \in I,\ j \ge k} (\lambda_j - \lambda_k)\, c_j(v)^2
\end{aligned}
$$
이다. (다)에 의해 모든 항이 $0$ 이상이므로 합은 $0$ 이상이고, 합이 $0$인 것은 정확히 $\lambda_j \ne \lambda_k$인 모든 $j$에서 $c_j(v) = 0$일 때이다. (2)의 증명에서 얻은 $E_\lambda$의 식에 의해 이것은 $v \in E_{\lambda_k}$와 같은 말이다. $v \ne 0_V$이면 $\lVert \iota v \rVert_H > 0$이므로 나누어 몫의 부등식을 얻는다. (가)에 의해 $e_k \in W_k$이고 $e_k \in E_{\lambda_k}$이므로 $e_k$에서 몫은 $\lambda_k$이다. $k = 1$이면 $W_1 = V$이다.

(ii) $v$가 $e_1, \dots, e_k$의 생성의 원소이면 (가)에 의해 $j > k$인 $j$에서 $c_j(v) = 0$이고, $j \le k$이면 $\lambda_j \le \lambda_k$이므로
$$
\begin{aligned}
a(v, v) &= \sum_{j=1}^{k} \lambda_j\, c_j(v)^2 \\
&\le \lambda_k\, \lVert \iota v \rVert_H^2
\end{aligned}
$$
이다.

**(6).** (i) 조건의 양변은 $v$에 대하여 $V_a$ 위의 유계 범함수이다. 힐베르트 공간의 정규직교 기저의 (6)에 의해 두 범함수가 같은 것은 정확히 모든 $g_k$에서, 곧 모든 $e_k$에서 값이 같을 때이다. $a(e_k, u) = a(u, e_k) = \lambda_k\, c_k(u)$이므로 $v = e_k$에서 조건은 $(\lambda_k - \mu)\, c_k(u) = \langle h, \iota e_k \rangle_H$이다.

(ii), (iii) $t_k = \langle h, \iota e_k \rangle_H$라 하고, $\lambda_k \ne \mu$이면 $s_k = t_k / (\lambda_k - \mu)$, $\lambda_k = \mu$이면 $s_k = 0$으로 두자. $\sum_{k \in I} \lambda_k s_k^2 < \infty$를 보인다. $\lambda_k > 2|\mu|$이면 $\lambda_k - \mu \ge \lambda_k / 2$이므로
$$
\lambda_k s_k^2 \le \frac{4}{\lambda_k}\, t_k^2 \le \frac{4}{\lambda_1}\, t_k^2
$$
이고, 베셀 부등식에 의해 $\sum_{k \in I} t_k^2 \le \lVert h \rVert_H^2$이다. $\lambda_k \le 2|\mu|$인 $k$는 (1)에 의해 유한 개이므로 합은 유한하다. 따라서 (4)의 (i)에 의해 $c_k(u_0) = s_k$인 $u_0 = \sum_{k \in I} s_k e_k \in V$가 있다.

$\mu$가 고윳값이 아니면 (2)에 의해 모든 $k$에서 $\lambda_k \ne \mu$이다. (i)의 조건은 모든 $k$에서 $c_k(u) = s_k$라는 것이고, (3)에 의해 그런 $u$는 $u_0$ 하나이다.

$\mu$가 고윳값이면 (i)의 조건은 $\lambda_k \ne \mu$인 $k$에서 $c_k(u) = s_k$이고 $\lambda_k = \mu$인 $k$에서 $t_k = 0$이라는 것이다. (2)에 의해 $\lambda_k = \mu$인 $e_k$들은 $E_\mu$의 기저이므로 뒤의 조건은 모든 $e \in E_\mu$에서 $\langle h, \iota e \rangle_H = 0$이라는 것과 같고, $u$와는 관계가 없다. 이 조건이 성립하면 $u_0$은 해이다. $u$가 해인 것은 정확히 $\lambda_k \ne \mu$인 모든 $k$에서 $c_k(u - u_0) = 0$일 때, 곧 $u - u_0 \in E_\mu$일 때이다.
:::

## 예시와 반례

:::example[수열공간과 좌표마다 1/n 을 곱하는 작용소]
$V = H = \ell^2(\mathbb{N})$([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 실수값 함수)이고 $(\iota v)(n) = \frac{1}{n}\, v(n)$, $a(v, w) = \langle v, w \rangle$라 합시다. $\frac{1}{n}$이 $0$으로 가므로 콤팩트 작용소의 (9)에 의해 $\iota$는 콤팩트 작용소이고, 단사라는 것은 바로 보입니다. $n$에서 값이 $1$이고 다른 점에서 $0$인 함수를 $p_n$으로 쓰면 $a(v, p_n) = v(n)$이고 $\langle \iota v, \iota p_n \rangle = \frac{1}{n^2}\, v(n)$입니다. 그래서 $\lambda_k = k^2$, $e_k = k\, p_k$가 고유계입니다. $c_k(v) = \frac{1}{k}\, v(k)$이므로 $\sum_{k=1}^{\infty} \lambda_k c_k(v)^2 = \sum_{k=1}^{\infty} v(k)^2$이 맞습니다.

$\iota(V)$는 모든 $p_n$의 배수를 포함하므로 $H$에서 조밀합니다. $h(n) = \frac{1}{n}$이면 $\langle h, \iota e_k \rangle = \frac{1}{k}$이고 $\sum_{k=1}^{\infty} k^2 \cdot \frac{1}{k^2} = \infty$이므로 (4)의 (ii)에 의해 $h \notin \iota(V)$입니다. $h = \iota v$이려면 모든 $n$에서 $v(n) = 1$이어야 하는데 이런 $v$는 $\ell^2(\mathbb{N})$에 없습니다.
:::

:::example[대칭행렬 하나]
$V = H = \mathbb{R}^2$이고 $\iota$가 항등함수이며
$$
\begin{aligned}
a(v, w) = {}&2v_1w_1 + v_1w_2 \\
&+ v_2w_1 + 2v_2w_2
\end{aligned}
$$
라 합시다. $a(v, v) = v_1^2 + v_2^2 + (v_1 + v_2)^2$이므로 $c = 1$로 가정이 성립합니다. $(a, \iota)$의 고윳값은 행렬 $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$의 고윳값 $1$, $3$이고, $e_1 = \frac{1}{\sqrt{2}}(1, -1)$, $e_2 = \frac{1}{\sqrt{2}}(1, 1)$로 잡을 수 있습니다. 몫 $a(v, v) / \lVert v \rVert^2$은 $v_1 + v_2 = 0$일 때 가장 작은 값 $1$을 갖습니다.
:::

:::counterexample[콤팩트가 아닌 단사]
$V = H = \ell^2(\mathbb{N})$(실수값 함수)이고 $\iota$가 항등함수, $a(v, w) = \sum_{n=1}^{\infty} \bigl(1 + \frac{1}{n}\bigr)\, v(n)\, w(n)$이라 합시다. $\iota$가 콤팩트 작용소라는 것만 빼고 모든 가정이 성립합니다. $v \ne 0$이면 $a(v, v) > \lVert v \rVert^2$이고, $n$에서만 값이 $1$인 함수에서 몫은 $1 + \frac{1}{n}$입니다. 몫의 하한은 $1$이지만 최솟값은 없습니다. 고윳값은 $1 + \frac{1}{n}$들이고 그 가운데 가장 작은 것이 없으므로, 작은 것부터 늘어놓을 수도 없습니다.
:::

:::counterexample[단사가 아닌 콤팩트 작용소]
$V = \mathbb{R}^2$, $H = \mathbb{R}$이고 $\iota(v) = v_1$, $a(v, w) = v_1w_1 + v_2w_2$라 합시다. 모든 $v$에서 $a(v, e) = \lambda\, v_1e_1$이려면 $e_2 = 0$이고 $e_1 = \lambda e_1$이어야 합니다. 그래서 고윳값은 $1$뿐이고 고유공간은 $(1, 0)$의 생성입니다. $v = (0, 1)$은 $\iota v = 0$이므로 고유벡터로 펼칠 수 없고, 고유벡터를 어떻게 모아도 (라)가 성립하지 않습니다.
:::

## 확인 질문

:::check[$V = H = \mathbb{R}^2$에서 $\iota(v) = (v_1 + v_2,\ v_2)$이고 $a$가 표준내적이면 고윳값은 얼마인가?]
$\langle \iota v, \iota e \rangle = v_1(e_1 + e_2) + v_2(e_1 + 2e_2)$이므로 조건은 $e_1 = \lambda(e_1 + e_2)$, $e_2 = \lambda(e_1 + 2e_2)$입니다. $0$이 아닌 해가 있는 것은 정확히 $(1 - \lambda)(1 - 2\lambda) - \lambda^2 = 0$, 곧 $\lambda^2 - 3\lambda + 1 = 0$일 때입니다. 고윳값은 $\frac{3 - \sqrt{5}}{2}$와 $\frac{3 + \sqrt{5}}{2}$입니다.
:::

:::check[고유계의 $(e_k)$도 $a$와 $\iota$만으로 정해지는가?]
정해지지 않습니다. $e_k$를 $-e_k$로 바꾸어도 네 조건이 성립합니다. $\dim E_\lambda \ge 2$이면 $E_\lambda$ 안에서 기저를 돌려 잡을 수도 있습니다. 정해지는 것은 $(\lambda_k)$와 고유공간입니다.
:::

:::check[$\mu$가 고윳값이 아니고 $h$가 $\iota(V)$의 모든 벡터와 직교하면 (6)의 해는 무엇인가?]
모든 $k$에서 $\langle h, \iota e_k \rangle_H = 0$이므로 $u = 0_V$입니다. 조건의 오른쪽이 모든 $v$에서 $0$이므로 $0_V$가 해라는 것은 바로 보이고, (6)의 (ii)는 다른 해가 없다는 것까지 말합니다.
:::
