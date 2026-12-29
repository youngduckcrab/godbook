---
title: 리 대수의 미분
title_en: Derivation of a Lie Algebra
aliases: [리 대수의 미분사상, 내부 미분, 리 대수의 라이프니츠 규칙, 미분 전체의 리 대수, derivation, inner derivation, Leibniz rule for derivations, Lie algebra of derivations]
kind: definition
field: lie-groups
msc: ["17B40"]
level: undergrad
summary: D[x, y] = [Dx, y] + [x, Dy] 인 선형사상을 리 대수의 미분이라 정의하고, 미분 전체 Der(L) 이 리 대수이고 딸림 표현의 상이 그 아이디얼이라는 것, 미분이 중심과 [L, L] 을 보존한다는 것, 되풀이한 미분의 라이프니츠 규칙과 고윳값을 뺀 꼴을 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, bilinear-map-over-a-field, invariant-subspace-over-a-field, eigenvalue-over-a-field, polynomial-of-linear-map-over-a-field, mathematical-induction, finite-sums-in-a-ring, laws-of-exponents, binomial-coefficient, matrix-over-a-ring, matrix-product-over-a-ring, first-isomorphism-theorem-for-modules, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra]
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Example 1.2.6, Definition 1.2.7, p.10, Exercise 1.2.8, p.11, Exercise 1.2.4, p.9; 1.1 Non-associative algebras, Lemma 1.1.5, p.4–5; 1.4 Representations of Lie algebras, Example 1.4.5, p.23; Chapter 2, 2.1 Weights and weight spaces, Proposition 2.1.7, p.48"
    checked: original
    note: "출처 Definition 1.2.7 은 곱이 있는 임의의 대수에서 미분을 정의한다. 이 항목은 리 대수만 다룬다. Example 1.2.6 의 끝이 딸림 표현의 값이 미분이라는 (2)의 (i)이다. Exercise 1.2.8 의 (a)가 (1)의 (i)의 부분 리 대수라는 것, (b)가 (4)의 (ii)의 라이프니츠 규칙이고, 증명은 독자에게 맡긴다. Lemma 1.1.5 는 결합대수에서 a, b 를 뺀 꼴의 이항식을 주며 (4)의 (i)과 닮았지만 다른 등식이다. 예 '2차원 리 대수의 미분' 의 리 대수는 Exercise 1.2.4 에 있다. 예 '가환 리 대수의 미분' 은 가환 리 대수 V 에서 Der(V) = gl(V) 라고 적는 Example 1.4.5 와 같은 내용이다. Proposition 2.1.7 의 첫 부분은 (4)의 (iii)의 마지막 문장을 가환 부분 리 대수의 무게 공간에 대하여 적은 것이다."
  - ref: etingof-lie-groups
    loc: "19절의 19.1 Semisimple elements, Lemma 19.1 과 그 증명, p.93–94; 8절의 8.1 The Jacobi identity, Proposition 8.1 의 증명, p.45, 8.4 The Lie algebra of vector fields, Proposition 8.10, p.47; 9절의 Example 9.7, p.50; 17절의 Proposition 17.9 앞의 문단, p.88–89; 48.1 Cohomology of Lie algebras with coefficients, Proposition 48.2 뒤의 3번, p.250"
    checked: original
    note: "출처 Lemma 19.1 의 증명은 딸림 표현의 값 ad x 에서 (4)의 (i)과 (iii)의 계산을 하고, 이항 전개를 네 첨자의 합으로 묶어 얻는다. 이 항목은 임의의 미분에서 진술하고 n 에 대한 귀납법으로 증명한다. Proposition 8.10 은 임의의 대수의 두 미분의 괄호가 미분이라는 것이고, 그 계산이 (1)의 (i)의 계산이다. Proposition 17.9 앞의 문단이 (2)의 (ii), (iii)을 적는다. Example 9.7 은 임의의 유한차원 대수의 미분을 정의한다. Proposition 8.1 의 증명은 야코비 항등식이 (2)의 (i)과 동치라고 적는다. 48.1 의 3번은 미분 전체의 리 대수에서 내부 미분 전체가 아이디얼이라는 것을 다시 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 리 괄호, 부분 리 대수, 아이디얼, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다. $L(L, L)$은 $L$에서 $L$로의 선형사상 전체이고([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]), 괄호 $[S, T] = S \circ T - T \circ S$로 리 대수로 본다. $T \in L(L, L)$의 거듭제곱 $T^k$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이고, $T$-불변과 제한한 사상 $T|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. 부분공간의 괄호 $[U, W]$와 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다. $C(n, k)$는 [[binomial-coefficient|이항계수]]이고, 정수 $q$와 $v \in L$에 대하여 $q \cdot v$는 덧셈군 $(L, +)$에서의 정수배이다. $i_L$은 $L$ 위의 항등함수이다.

**정의.** $D \in L(L, L)$이 리 대수 $L$의 **미분**(derivation)인 것은 정확히 모든 $x, y \in L$에서
$$
D[x, y] = [Dx, y] + [x, Dy]
$$
일 때이다. $L$의 미분 전체의 집합을 $\operatorname{Der}(L)$로 쓴다. 함수의 도함수를 구하는 미분과는 다른 말이고, 곱의 미분법과 같은 꼴의 등식을 만족하는 선형사상을 가리킨다.

다음이 성립한다. $D$는 $L$의 미분이다.

1. (미분 전체)
   - (i) $\operatorname{Der}(L)$은 리 대수 $L(L, L)$의 부분 리 대수이다. 곧 미분의 합과 스칼라배는 미분이고, $D$, $E$가 미분이면 $D \circ E - E \circ D$도 미분이다.
   - (ii) $x_1, \dots, x_r$이 $L$을 ($F$ 위의 벡터공간으로) 생성하는 열이고 $T \in L(L, L)$이면, $T$가 미분인 것은 정확히 $j < k$인 모든 $j, k \in \{1, \dots, r\}$에서 $T[x_j, x_k] = [Tx_j, x_k] + [x_j, Tx_k]$일 때이다.
2. (내부 미분)
   - (i) 모든 $x \in L$에서 $\operatorname{ad}(x)$는 $L$의 미분이다. 이런 꼴의 미분을 **내부 미분**(inner derivation)이라 한다.
   - (ii) 모든 $x \in L$에서 $[D, \operatorname{ad}(x)] = \operatorname{ad}(Dx)$이다.
   - (iii) 내부 미분 전체 $\operatorname{Ran} \operatorname{ad}$는 리 대수 $\operatorname{Der}(L)$의 아이디얼이다.
3. (미분이 보존하는 부분공간)
   - (i) $U$, $W$가 $L$의 $D$-불변 부분공간이면 $[U, W]$도 $D$-불변이다. 특히 $[L, L]$은 $D$-불변이다.
   - (ii) $Z(L)$은 $D$-불변이다.
   - (iii) $\operatorname{Ker} D$는 $L$의 부분 리 대수이다.
   - (iv) $M$이 $L$의 $D$-불변인 부분 리 대수이면 $D|_M$은 리 대수 $M$의 미분이다. 특히 $I$가 $L$의 아이디얼이고 $x \in L$이면 $\operatorname{ad}(x)|_I$는 리 대수 $I$의 미분이다.
   - (v) $I$가 $L$의 $D$-불변인 아이디얼이면, 모든 $x \in L$에서 $\bar{D}(x + I) = Dx + I$인 함수 $\bar{D} : L/I \to L/I$가 정확히 하나 있고, $\bar{D}$는 [[quotient-lie-algebra|몫 리 대수]] $L/I$의 미분이다.
4. (라이프니츠 규칙) $x, y \in L$, $\lambda, \mu \in F$이고 $n$이 $0$ 이상인 정수라 하자.
   - (i) $D_\lambda = D - \lambda i_L$, $D_\mu = D - \mu i_L$로 쓰면
     $$
     \begin{aligned}
     &\bigl(D - (\lambda + \mu)i_L\bigr)^n [x, y] \\
     &= \sum_{k=0}^{n} C(n, k) \cdot [D_\lambda^{\,k} x, D_\mu^{\,n-k} y]
     \end{aligned}
     $$
     이다.
   - (ii) 특히
     $$
     \begin{aligned}
     &D^n [x, y] \\
     &= \sum_{k=0}^{n} C(n, k) \cdot [D^k x, D^{n-k} y]
     \end{aligned}
     $$
     이다.
   - (iii) $p$, $q$가 $0$ 이상인 정수이고 $(D - \lambda i_L)^p x = 0_L$, $(D - \mu i_L)^q y = 0_L$이면
     $$
     \bigl(D - (\lambda + \mu)i_L\bigr)^{p+q} [x, y] = 0_L
     $$
     이다. $Dx = \lambda x$이고 $Dy = \mu y$이면 $D[x, y] = (\lambda + \mu)[x, y]$이다.
:::

:::english
Let $F$ be a field and let $L$ be a Lie algebra over $F$. Lie brackets, Lie subalgebras, ideals and the adjoint representation $\operatorname{ad}$ are those of that entry. $L(L, L)$ is the set of all linear maps from $L$ to $L$, regarded as a Lie algebra with the bracket $[S, T] = S \circ T - T \circ S$. The power $T^k$ of $T \in L(L, L)$ is that of the entry on substituting a linear map into a polynomial, and $T$-invariance and the restricted map $T|_W$ are those of the entry on invariant subspaces over a field. The bracket $[U, W]$ of subspaces and the center $Z(L)$ are those of the entry on operations on ideals, centralizers and normalizers. $C(n, k)$ is the binomial coefficient, and for an integer $q$ and $v \in L$, $q \cdot v$ is the integer multiple in the additive group $(L, +)$. $i_L$ is the identity function on $L$.

**Definition.** $D \in L(L, L)$ is a **derivation** of the Lie algebra $L$ exactly when
$$
D[x, y] = [Dx, y] + [x, Dy]
$$
for all $x, y \in L$. The set of all derivations of $L$ is written $\operatorname{Der}(L)$. This word is different from differentiation, the operation of finding the derivative of a function; it refers to a linear map satisfying an equation of the same form as the product rule.

The following hold. $D$ is a derivation of $L$.

1. (All derivations)
   - (i) $\operatorname{Der}(L)$ is a Lie subalgebra of the Lie algebra $L(L, L)$. That is, sums and scalar multiples of derivations are derivations, and if $D$, $E$ are derivations then so is $D \circ E - E \circ D$.
   - (ii) If $x_1, \dots, x_r$ is a sequence spanning $L$ (as a vector space over $F$) and $T \in L(L, L)$, then $T$ is a derivation exactly when $T[x_j, x_k] = [Tx_j, x_k] + [x_j, Tx_k]$ for all $j, k \in \{1, \dots, r\}$ with $j < k$.
2. (Inner derivations)
   - (i) For every $x \in L$, $\operatorname{ad}(x)$ is a derivation of $L$. A derivation of this form is called an **inner derivation**.
   - (ii) For every $x \in L$, $[D, \operatorname{ad}(x)] = \operatorname{ad}(Dx)$.
   - (iii) The set $\operatorname{Ran} \operatorname{ad}$ of all inner derivations is an ideal of the Lie algebra $\operatorname{Der}(L)$.
3. (Subspaces preserved by a derivation)
   - (i) If $U$, $W$ are $D$-invariant subspaces of $L$, then $[U, W]$ is also $D$-invariant. In particular $[L, L]$ is $D$-invariant.
   - (ii) $Z(L)$ is $D$-invariant.
   - (iii) $\operatorname{Ker} D$ is a Lie subalgebra of $L$.
   - (iv) If $M$ is a $D$-invariant Lie subalgebra of $L$, then $D|_M$ is a derivation of the Lie algebra $M$. In particular, if $I$ is an ideal of $L$ and $x \in L$, then $\operatorname{ad}(x)|_I$ is a derivation of the Lie algebra $I$.
   - (v) If $I$ is a $D$-invariant ideal of $L$, then there is exactly one function $\bar{D} : L/I \to L/I$ with $\bar{D}(x + I) = Dx + I$ for every $x \in L$, and $\bar{D}$ is a derivation of the quotient Lie algebra $L/I$.
4. (The Leibniz rule) Let $x, y \in L$, $\lambda, \mu \in F$ and let $n$ be an integer at least $0$.
   - (i) Writing $D_\lambda = D - \lambda i_L$ and $D_\mu = D - \mu i_L$, we have
     $$
     \begin{aligned}
     &\bigl(D - (\lambda + \mu)i_L\bigr)^n [x, y] \\
     &= \sum_{k=0}^{n} C(n, k) \cdot [D_\lambda^{\,k} x, D_\mu^{\,n-k} y].
     \end{aligned}
     $$
   - (ii) In particular
     $$
     \begin{aligned}
     &D^n [x, y] \\
     &= \sum_{k=0}^{n} C(n, k) \cdot [D^k x, D^{n-k} y]
     \end{aligned}.
     $$
   - (iii) If $p$, $q$ are integers at least $0$ and $(D - \lambda i_L)^p x = 0_L$, $(D - \mu i_L)^q y = 0_L$, then
     $$
     \bigl(D - (\lambda + \mu)i_L\bigr)^{p+q} [x, y] = 0_L.
     $$
     If $Dx = \lambda x$ and $Dy = \mu y$, then $D[x, y] = (\lambda + \mu)[x, y]$.
:::

## 직관

두 함수의 곱을 미분하면 $(fg)' = f'g + fg'$입니다. 곱의 자리에 리 괄호를 넣은 것이 미분의 조건입니다. 괄호 $[x, y]$의 변화는 $x$만 변한 몫과 $y$만 변한 몫의 합이라는 뜻입니다.

두 사람이 함께 만든 결과물에 견주어 봅시다. 각자의 몫이 조금씩 바뀔 때 결과물의 변화는, 첫째 사람만 바뀌었을 때의 변화와 둘째 사람만 바뀌었을 때의 변화를 더한 것으로 어림할 수 있습니다. 비유가 맞지 않는 곳은 "어림"입니다. 미분의 조건은 어림이 아니라 정확한 등식입니다.

가장 가까운 예는 딸림 표현입니다. 야코비 항등식을 $[x, [y, z]] = [[x, y], z] + [y, [x, z]]$로 쓰면, "$x$와 괄호 취하기"가 미분이라는 말이 됩니다. 야코비 항등식은 리 대수의 원소마다 미분을 하나씩 준다는 조건인 셈입니다.

(4)는 미분을 여러 번 한 결과입니다. $n$번 가운데 $k$번이 $x$에, 나머지가 $y$에 돌아가고, 그 고르는 방법의 수가 $C(n, k)$입니다. 고윳값을 뺀 꼴에서는 $[x, y]$의 고윳값이 두 고윳값의 합이 됩니다. 곱의 지수가 더해지는 것과 같은 모양이고, 리 대수를 고유공간으로 나누어 볼 때 괄호가 어느 칸으로 가는지를 알려 줍니다.

## 성질의 증명

:::proof
**쓰는 사실.** "LA의 (n)"은 [[lie-algebra|리 대수]]의 (n), "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (n)이다. 괄호는 두 자리에서 모두 선형이다. $T \in L(L, L)$이면 $T^{k+1} = T \circ T^k$이고 $T^{j+k} = T^j \circ T^k$이다([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (1)의 (i)). 귀납법은 [[mathematical-induction|수학적 귀납법]](시작점 $0$)이다.

**1의 증명.** (i) 조건의 두 쪽은 $D$에 대하여 선형이므로 미분의 합과 스칼라배는 미분이고, 영사상도 미분이다. $D$, $E$가 미분이면
$$
\begin{aligned}
&D(E[x, y]) = D[Ex, y] + D[x, Ey] \\
&= [DEx, y] + [Ex, Dy] \\
&\quad + [Dx, Ey] + [x, DEy]
\end{aligned}
$$
이다($DEx = D(Ex)$로 줄여 썼다). $D$와 $E$를 바꾼 식을 빼면 가운데 두 항이 지워져
$$
\begin{aligned}
[D, E][x, y] &= \bigl[[D, E]x, y\bigr] \\
&\quad + \bigl[x, [D, E]y\bigr]
\end{aligned}
$$
이다. (ii) 미분이면 조건은 그 특별한 경우이다. 거꾸로 조건이 성립한다고 하고 $\beta(x, y) = T[x, y] - [Tx, y] - [x, Ty]$라 하자. $\beta$는 쌍선형이고 $\beta(x, x) = -[Tx, x] - [x, Tx] = 0_L$이다. 또 $\beta(y, x) = -\beta(x, y)$이다. 따라서 모든 $j$, $k$에서 $\beta(x_j, x_k) = 0_L$이고, [[bilinear-map-over-a-field|쌍선형사상]]의 (2)에 의해 $\beta$의 모든 값이 $0_L$이다.

**2의 증명.** (i) LA의 (1)의 (ii)는 $\operatorname{ad}(x)[y, z] = [\operatorname{ad}(x)y, z] + [y, \operatorname{ad}(x)z]$이다. (ii) $y \in L$이면 $D[x, y] - [x, Dy] = [Dx, y]$이다. (iii) $\operatorname{Ran} \operatorname{ad}$는 $\operatorname{ad}$가 선형이므로 부분공간이고 (i)에 의해 $\operatorname{Der}(L)$에 포함된다. (ii)에 의해 아이디얼이다.

**3의 증명.** (i) $D[u, w] = [Du, w] + [u, Dw] \in [U, W]$이고 $D$는 선형이므로 $[U, W]$의 유한 합도 $[U, W]$로 간다. (ii) $z \in Z(L)$이고 $y \in L$이면 $[Dz, y] = D[z, y] - [z, Dy] = 0_L$이다. (iii) 핵은 부분공간이고, $Dx = Dy = 0_L$이면 $D[x, y] = 0_L$이다. (iv) 조건이 $M$의 원소에서도 성립한다. $I$는 아이디얼이므로 $\operatorname{ad}(x)$-불변이다. (v) $D(I) \subseteq I$이므로 이런 함수는 정확히 하나 있고 선형이다([[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)). 몫의 괄호는 대표로 계산하므로 $\bar{D}[x + I, y + I] = D[x, y] + I = [Dx + I, y + I] + [x + I, Dy + I]$이다.

**4의 증명.** (i) $T = D - (\lambda + \mu)i_L$이라 하자. 모든 $u, v \in L$에서
$$
\begin{aligned}
T[u, v] &= [Du, v] + [u, Dv] \\
&\quad - \lambda[u, v] - \mu[u, v] \\
&= [D_\lambda u, v] + [u, D_\mu v]
\end{aligned}
$$
이다. 이것을 (다)라 하자. $n$에 대한 귀납법을 쓴다. $n = 0$이면 두 쪽은 $[x, y]$이다($C(0, 0) = 1$). $n$에서 성립한다고 하고, 정수 $j$, $k \ge 0$에 대하여 $c_{j,k} = [D_\lambda^{\,j} x, D_\mu^{\,k} y]$로 쓰자. (다)에 의해 $T c_{k, n-k} = c_{k+1, n-k} + c_{k, n+1-k}$이다. $T$는 덧셈군의 준동형이므로 정수배를 보존하고, 따라서
$$
\begin{aligned}
&T^{n+1}[x, y] = T\bigl(T^n[x, y]\bigr) \\
&= \sum_{k=0}^{n} C(n, k) \cdot c_{k+1, n-k} \\
&\quad + \sum_{k=0}^{n} C(n, k) \cdot c_{k, n+1-k}
\end{aligned}
$$
이다. 첫 합에서 $k + 1$을 새 첨자로 삼으면 $\sum_{k=1}^{n+1} C(n, k-1) \cdot c_{k, n+1-k}$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (5)). [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, -1) = 0 = C(n, n+1)$이므로 두 합을 모두 $k = 0$부터 $n + 1$까지의 합으로 쓸 수 있고, 파스칼 규칙에 의해
$$
\begin{aligned}
&T^{n+1}[x, y] \\
&= \sum_{k=0}^{n+1} \bigl(C(n, k-1) + C(n, k)\bigr) \cdot c_{k, n+1-k} \\
&= \sum_{k=0}^{n+1} C(n+1, k) \cdot c_{k, n+1-k}
\end{aligned}
$$
이다(정수배의 계산은 [[laws-of-exponents|지수법칙]]의 (6)). (ii) $\lambda = \mu = 0$인 경우이다.

(iii) (i)을 $n = p + q$에 쓴다. $0 \le k \le p + q$이면 $k \ge p$이거나 $n - k \ge q$이다($k < p$이면 $n - k > q$이다). 앞의 경우 $D_\lambda^{\,k} x = D_\lambda^{\,k-p}(D_\lambda^{\,p} x) = 0_L$이고, 뒤의 경우 같은 까닭으로 $D_\mu^{\,n-k} y = 0_L$이므로 모든 항이 $0_L$이다. 마지막 문장은 정의에서 바로 나온다: $D[x, y] = [\lambda x, y] + [x, \mu y]$이다.
:::

## 예시와 반례

:::example[가환 리 대수의 미분]
$L$이 가환이면 조건의 두 쪽이 모두 $0_L$이므로 $L$에서 $L$로의 모든 선형사상이 미분입니다. 곧 $\operatorname{Der}(L) = L(L, L)$입니다. 한편 내부 미분은 영사상 하나뿐입니다. 그래서 내부 미분이 아닌 미분이 흔히 있습니다. 예컨대 $L \ne \{0_L\}$이면 항등함수 $i_L$이 그렇습니다.
:::

:::example[2차원 리 대수의 미분]
$L = \operatorname{span}_F(x, y)$이고 $x$, $y$가 기저이며 $[x, y] = y$라 합시다. 둘째 줄이 $0$인 $2 \times 2$ 행렬 전체에서 $(1, 1)$ 성분만 $1$인 [[matrix-over-a-ring|행렬]]을 $x$로, $(1, 2)$ 성분만 $1$인 행렬을 $y$로 두면 이런 리 대수를 얻습니다. $Dx = ax + by$, $Dy = cx + dy$인 선형사상 $D$가 미분인 것은 (1)의 (ii)에 의해

$$
\begin{aligned}
cx + dy &= D[x, y] = [Dx, y] + [x, Dy] \\
&= ay + dy
\end{aligned}
$$

일 때, 곧 $a = c = 0$일 때입니다. 그러면 $Dx = by$, $Dy = dy$이고, 이것은 $\operatorname{ad}(dx - by)$와 같습니다($[dx - by, x] = by$, $[dx - by, y] = dy$). 이 리 대수에서는 모든 미분이 내부 미분입니다.
:::

:::example[sl₂(ℂ) 에서 ad(H) 의 고윳값]
$\mathfrak{sl}_2(\mathbb{C})$에서 $D = \operatorname{ad}(H)$라 하면 $DX = 2X$, $DH = 0$, $DY = -2Y$입니다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)). (4)의 (iii)은 $[X, Y]$의 고윳값이 $2 + (-2) = 0$이라고 말하고, 실제로 $[X, Y] = H$입니다. $[H, X]$의 고윳값은 $0 + 2 = 2$이고 실제로 $[H, X] = 2X$입니다.
:::

:::counterexample[미분의 합성]
$D = \operatorname{ad}(X)$는 $\mathfrak{sl}_2(\mathbb{C})$의 미분이지만 $D \circ D$는 미분이 아닙니다. $DY = H$, $D^2 Y = [X, H] = -2X$이고 $DH = -2X$, $D^2 H = 0$입니다. $D^2[H, Y] = D^2(-2Y) = 4X$인데

$$
\begin{aligned}
&[D^2 H, Y] + [H, D^2 Y] \\
&= 0 - 2[H, X] = -4X
\end{aligned}
$$

입니다. (4)의 (ii)가 말하듯 빠진 항 $2[DH, DY] = 2[-2X, H] = 8X$가 있어야 등식이 맞습니다.
:::

:::counterexample[항등함수]
$L$이 가환이 아니면 항등함수 $i_L$은 미분이 아닙니다. $[x, y] \ne 0_L$이면 조건의 왼쪽은 $[x, y]$이고 오른쪽은 $[x, y] + [x, y]$이어서 둘의 차가 $[x, y]$입니다.
:::

## 확인 질문

:::check[$D$가 미분이고 $\operatorname{ad}(x) = \operatorname{ad}(x')$이면 $\operatorname{ad}(Dx) = \operatorname{ad}(Dx')$인가?]
그렇습니다. $\operatorname{ad}(x - x') = o$이면 $x - x' \in Z(L)$이고, (3)의 (ii)에 의해 $Dx - Dx' \in Z(L)$입니다. (2)의 (ii)로 보아도 $\operatorname{ad}(Dx) = [D, \operatorname{ad}(x)]$는 $\operatorname{ad}(x)$만으로 정해집니다.
:::

:::check[$D^2 = o$이면 $[Dx, Dy]$에 대해 무엇을 알 수 있는가?]
(4)의 (ii)를 $n = 2$에 쓰면 $0_L = D^2[x, y] = 2 \cdot [Dx, Dy]$입니다. $F$에서 $1 + 1 \ne 0$이면 $[Dx, Dy] = 0_L$입니다. $1 + 1 = 0$인 체에서는 이 등식이 아무것도 알려 주지 않습니다.
:::
