---
title: 로런츠 군의 리 대수
title_en: The Lie Algebra of the Lorentz Group
aliases: [로런츠 리 대수, 로런츠 대수, 부스트의 생성원, Lorentz algebra, generators of boosts and rotations]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "17B81"]
level: undergrad
summary: 로런츠 군의 리 대수는 민코프스키 형식에 대해 반대칭인 행렬 전체이고, 부스트를 만드는 벡터 하나와 회전을 만드는 반대칭행렬 하나로 나뉜다. 부스트는 행렬 지수이다. 부스트 쪽 두 원소의 괄호는 회전 쪽으로 나온다.
requires: [minkowski-form, lorentz-group, orthochronous-lorentz-group, lorentz-boost, components-of-the-lorentz-group, lie-algebra, lie-algebra-of-a-matrix-group, lie-algebras-of-classical-groups, matrix-exponential, complex-matrix-exponential-laws, one-parameter-subgroup, identity-component-and-exponentials, rotation-about-an-axis, cross-product, su2-and-so3-lie-algebras, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.3절, 식 (50a)–(50b), p.17; 식 (51a)–(51c)와 그 뒤, p.18; 부록 A.9.2, 식 (190a), p.59; 식 (191a)–(192), (195a), p.60"
    checked: original
    note: "출처는 부록에서 비퇴화 쌍선형 형식을 지키는 군의 리 대수를 곡선의 미분으로 얻어 (191a)로 적고, 기저 (192)와 그 괄호 (195a)를 준다. 4.3절은 그것을 공간의 차원이 3 인 로런츠 군에 써서 회전의 생성원 Jᵢ 와 부스트의 생성원 Kᵢ 의 괄호 (51a)–(51c)를 적는다. 빛의 빠르기를 1 로 두면 K_a 와 B_b 로 적은 (4)의 세 식에 해당한다. 이 항목의 (1)의 증명은 곡선을 미분하지 않고 행렬 지수의 전치와 역행렬을 견주는 것으로, 출처와 다르다. 반례 '부스트 쪽만으로는 부분 리 대수가 되지 않는다'는 p.18 에서 (51c) 뒤에 적은 말과 같은 대상이다."
  - ref: chin-constant-electromagnetic-field
    loc: "식 (2.8), p.2; 식 (2.12)–(2.13)과 그 뒤, p.2–3; 식 (3.1), p.3"
    checked: original
    note: "출처는 부스트의 생성원의 지수를 급수로 펼쳐 쌍곡코사인과 쌍곡사인을 얻는다. 출처의 생성원은 미분연산자이고, 괄호 (3.1)의 부호는 이 항목의 (4)의 행렬의 괄호와 모두 반대이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzAlgebra/Basic.lean:29, 47; Physlib/Relativity/LorentzAlgebra/Basis.lean:357, 365, 384, 404; Physlib/Relativity/LorentzAlgebra/ExponentialMap.lean:70"
    checked: original
    note: "출처는 공간의 차원이 3 일 때 리 대수를 형식에 대해 반대칭인 행렬로 정하고, 차원이 6 이라는 것(Basis.lean 357행), 생성원의 괄호(365, 384, 404행), 리 대수의 원소의 지수가 로런츠 변환이라는 것(ExponentialMap.lean 70행)을 보인다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계(n = 1, χ = 0, 단위행렬)를 넣어 설명 문장 여섯과 인용 번호 하나를 고쳤다. 지휘자가 진술·증명과 예시의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 행렬 $J = \operatorname{diag}(-1, 1, \dots, 1)$은 [[minkowski-form|민코프스키 공간]]의 것이다. 나누어 적은 행렬, $\mathbf{b}\mathbf{c}^T$, $\operatorname{diag}(a, D)$와 $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]], $\operatorname{SO}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]], 부스트 $L(\chi, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]]의 것이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $\exp$는 [[matrix-exponential|행렬 지수]], $[X, Y] = XY - YX$는 [[lie-algebra|리 대수]], $n \times n$ 반대칭행렬 전체 $\mathfrak{so}(n)$은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 것이다. $\mathbf{a} \in \mathbb{R}^n$에 대하여
$$
B_{\mathbf{a}} = \begin{pmatrix} 0 & \mathbf{a}^T \\ \mathbf{a} & O \end{pmatrix}
$$
로 둔다. 곧 $B_{\mathbf{a}}x = (\langle \mathbf{a}, \mathbf{x} \rangle,\ x_0\mathbf{a})$이다.

1. (리 대수) $\operatorname{Lie}(\operatorname{O}(1, n)) = \operatorname{Lie}(\operatorname{SO}^{+}(1, n))$이고, 이 집합을 $\mathfrak{so}(1, n)$으로 쓴다. $(n+1) \times (n+1)$ 실행렬 $X$에 대하여 다음 넷은 서로 같은 말이다.
   - (가) $X \in \mathfrak{so}(1, n)$이다.
   - (나) $X^TJ + JX = O$이다.
   - (다) 모든 $x, y \in \mathbb{R}^{1+n}$에서 $\eta(Xx, y) + \eta(x, Xy) = 0$이다.
   - (라) $X = B_{\mathbf{a}} + \operatorname{diag}(0, A)$인 $\mathbf{a} \in \mathbb{R}^n$과 $A \in \mathfrak{so}(n)$이 있다.

   (라)의 $\mathbf{a}$와 $A$는 $X$로 정해진다. $\mathfrak{so}(1, n)$은 $\mathbb{R}$ 위의 리 대수이고 차원은 $\frac{1}{2}n(n + 1)$이다.
2. (지수) $\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $\chi$가 실수이며 $A \in \mathfrak{so}(n)$이면
   $$
   \begin{aligned}
   \exp(\chi B_{\mathbf{e}}) &= L(\chi, \mathbf{e}), \\
   \exp(\operatorname{diag}(0, A)) &= \operatorname{diag}(1, \exp(A))
   \end{aligned}
   $$
   이다. 따라서 $B_{\mathbf{a}}$ 전체의 지수는 정확히 부스트 전체이다.
3. (괄호) $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$이고 $A, A' \in \mathfrak{so}(n)$이면
   $$
   \begin{aligned}
   &[B_{\mathbf{a}}, B_{\mathbf{b}}] \\
   &\quad = \operatorname{diag}(0,\ \mathbf{a}\mathbf{b}^T - \mathbf{b}\mathbf{a}^T), \\
   &[\operatorname{diag}(0, A), B_{\mathbf{a}}] = B_{A\mathbf{a}}, \\
   &[\operatorname{diag}(0, A), \operatorname{diag}(0, A')] \\
   &\quad = \operatorname{diag}(0, [A, A'])
   \end{aligned}
   $$
   이다. $[B_{\mathbf{a}}, B_{\mathbf{b}}] = O$인 것은 정확히 $\mathbf{a}$와 $\mathbf{b}$가 일차종속일 때이다.
4. ($n = 3$) $K_{\mathbf{a}}$가 [[rotation-about-an-axis|외적의 행렬]], 곧 [[cross-product|외적]]으로 $K_{\mathbf{a}}\mathbf{x} = \mathbf{a} \times \mathbf{x}$인 행렬이면 $\mathfrak{so}(1, 3)$의 원소는 모두 $B_{\mathbf{a}} + \operatorname{diag}(0, K_{\mathbf{b}})$로 꼭 한 가지로 쓰이고
   $$
   \begin{aligned}
   &[\operatorname{diag}(0, K_{\mathbf{a}}), \operatorname{diag}(0, K_{\mathbf{b}})] \\
   &\quad = \operatorname{diag}(0, K_{\mathbf{a} \times \mathbf{b}}), \\
   &[\operatorname{diag}(0, K_{\mathbf{a}}), B_{\mathbf{b}}] = B_{\mathbf{a} \times \mathbf{b}}, \\
   &[B_{\mathbf{a}}, B_{\mathbf{b}}] \\
   &\quad = -\operatorname{diag}(0, K_{\mathbf{a} \times \mathbf{b}})
   \end{aligned}
   $$
   이다.
5. (지수의 곱) $\Lambda \in \operatorname{O}(1, n)$이 $\operatorname{SO}^{+}(1, n)$의 원소인 것은 정확히 $\Lambda$가 $\mathfrak{so}(1, n)$의 원소 유한 개의 지수의 곱일 때이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$ and the matrix $J = \operatorname{diag}(-1, 1, \dots, 1)$ are those of Minkowski space. Block matrices, $\mathbf{b}\mathbf{c}^T$, $\operatorname{diag}(a, D)$ and $\operatorname{O}(1, n)$ are as in the definition of the Lorentz group, $\operatorname{SO}^{+}(1, n)$ is the restricted Lorentz group, and $L(\chi, \mathbf{e})$ is a boost. $\operatorname{Lie}(G)$ is the Lie algebra of a matrix group, $\exp$ is the matrix exponential, $[X, Y] = XY - YX$, and $\mathfrak{so}(n)$ is the set of all skew-symmetric $n \times n$ matrices. For $\mathbf{a} \in \mathbb{R}^n$ put
$$
B_{\mathbf{a}} = \begin{pmatrix} 0 & \mathbf{a}^T \\ \mathbf{a} & O \end{pmatrix},
$$
that is, $B_{\mathbf{a}}x = (\langle \mathbf{a}, \mathbf{x} \rangle,\ x_0\mathbf{a})$.

1. (The Lie algebra) We have $\operatorname{Lie}(\operatorname{O}(1, n)) = \operatorname{Lie}(\operatorname{SO}^{+}(1, n))$, and we write $\mathfrak{so}(1, n)$ for this set. For an $(n+1) \times (n+1)$ real matrix $X$ the following four statements are equivalent.
   - (a) $X \in \mathfrak{so}(1, n)$.
   - (b) $X^TJ + JX = O$.
   - (c) $\eta(Xx, y) + \eta(x, Xy) = 0$ for all $x, y \in \mathbb{R}^{1+n}$.
   - (d) $X = B_{\mathbf{a}} + \operatorname{diag}(0, A)$ for some $\mathbf{a} \in \mathbb{R}^n$ and $A \in \mathfrak{so}(n)$.

   In (d), $\mathbf{a}$ and $A$ are determined by $X$. The set $\mathfrak{so}(1, n)$ is a Lie algebra over $\mathbb{R}$ of dimension $\frac{1}{2}n(n + 1)$.
2. (Exponentials) If $\mathbf{e} \in \mathbb{R}^n$ is a unit vector, $\chi$ is a real number and $A \in \mathfrak{so}(n)$, then
   $$
   \begin{aligned}
   \exp(\chi B_{\mathbf{e}}) &= L(\chi, \mathbf{e}), \\
   \exp(\operatorname{diag}(0, A)) &= \operatorname{diag}(1, \exp(A)).
   \end{aligned}
   $$
   Hence the exponentials of the matrices $B_{\mathbf{a}}$ are exactly the boosts.
3. (Brackets) If $\mathbf{a}, \mathbf{b} \in \mathbb{R}^n$ and $A, A' \in \mathfrak{so}(n)$, then
   $$
   \begin{aligned}
   &[B_{\mathbf{a}}, B_{\mathbf{b}}] \\
   &\quad = \operatorname{diag}(0,\ \mathbf{a}\mathbf{b}^T - \mathbf{b}\mathbf{a}^T), \\
   &[\operatorname{diag}(0, A), B_{\mathbf{a}}] = B_{A\mathbf{a}}, \\
   &[\operatorname{diag}(0, A), \operatorname{diag}(0, A')] \\
   &\quad = \operatorname{diag}(0, [A, A']).
   \end{aligned}
   $$
   We have $[B_{\mathbf{a}}, B_{\mathbf{b}}] = O$ if and only if $\mathbf{a}$ and $\mathbf{b}$ are linearly dependent.
4. ($n = 3$) If $K_{\mathbf{a}}$ is the matrix of the cross product, that is, $K_{\mathbf{a}}\mathbf{x} = \mathbf{a} \times \mathbf{x}$, then every element of $\mathfrak{so}(1, 3)$ is $B_{\mathbf{a}} + \operatorname{diag}(0, K_{\mathbf{b}})$ in exactly one way, and
   $$
   \begin{aligned}
   &[\operatorname{diag}(0, K_{\mathbf{a}}), \operatorname{diag}(0, K_{\mathbf{b}})] \\
   &\quad = \operatorname{diag}(0, K_{\mathbf{a} \times \mathbf{b}}), \\
   &[\operatorname{diag}(0, K_{\mathbf{a}}), B_{\mathbf{b}}] = B_{\mathbf{a} \times \mathbf{b}}, \\
   &[B_{\mathbf{a}}, B_{\mathbf{b}}] \\
   &\quad = -\operatorname{diag}(0, K_{\mathbf{a} \times \mathbf{b}}).
   \end{aligned}
   $$
5. (Products of exponentials) An element $\Lambda$ of $\operatorname{O}(1, n)$ belongs to $\operatorname{SO}^{+}(1, n)$ if and only if $\Lambda$ is a product of finitely many exponentials of elements of $\mathfrak{so}(1, n)$.
:::

## 직관

리 대수의 원소는 군 안에서 단위행렬을 떠나는 순간의 속도입니다. 신속도를 조금씩 늘려 가는 부스트 $L(\chi, \mathbf{e})$를 $\chi = 0$에서 미분하면 $\cosh$는 $0$을, $\sinh$는 $1$을 내놓으므로 $B_{\mathbf{e}}$가 남습니다. 회전 쪽에서는 이미 아는 반대칭행렬이 나옵니다.

두 종류의 행렬은 모양이 다릅니다. 회전을 만드는 $\operatorname{diag}(0, A)$는 반대칭이고, 부스트를 만드는 $B_{\mathbf{a}}$는 대칭입니다. $2 \times 2$ 반대칭행렬의 지수에는 사인과 코사인이 나오고, $B_{\mathbf{e}}$의 지수에는 쌍곡사인과 쌍곡코사인이 나옵니다. $J$가 시간의 부호를 바꾸어 놓은 탓에 시간과 공간이 만나는 자리에서만 부호가 뒤집힌 것입니다.

괄호는 두 일을 순서를 바꾸어 했을 때 생기는 어긋남을 잽니다. $\mathbf{a}$와 $\mathbf{b}$가 평행하지 않으면 $B_{\mathbf{a}}$와 $B_{\mathbf{b}}$의 괄호는 영행렬이 아니고 회전 쪽에 떨어집니다. $n \ge 2$일 때 부스트만 모아서는 군이 되지 않는 까닭이 여기서도 보입니다. $n = 3$에서 부스트끼리의 괄호는 회전끼리의 괄호와 부호가 반대입니다.

## 증명

:::idea
$\exp(tX)$가 로런츠 변환이라는 조건을 $\exp(tX^T) = \exp(-tJXJ)$로 고쳐 쓰면, 모든 $t$에서 성립하는 것이 $X^T = -JXJ$와 같다. 지수의 값은 한 매개변수 부분군이 $0$에서의 미분계수로 정해진다는 것에서 나온다.
:::

:::hint
$J^{-1} = J$이므로 $J\exp(Y)J = \exp(JYJ)$입니다.
:::

:::hint
$\chi$에서의 값이 $L(\chi, \mathbf{e})$인 함수는 왜 한 매개변수 부분군입니까?
:::

:::proof
**(1)의 증명.** 먼저 (가)를 $X \in \operatorname{Lie}(\operatorname{O}(1, n))$으로 읽고 증명한다. 실수 $t$마다 $\exp(tX)$가 $\operatorname{O}(1, n)$의 원소인 것은 정확히 $\exp(tX)^TJ\exp(tX) = J$일 때이다. [[complex-matrix-exponential-laws|행렬 지수의 법칙]]의 (2)와 (3)에 의해 $\exp(tX)^T = \exp(tX^T)$이고 $\exp(tX)^{-1} = \exp(-tX)$이며, $J^{-1} = J$이므로 [[matrix-exponential|행렬 지수]]의 (7)에 의해 이 조건은
$$
\begin{aligned}
\exp(tX^T) &= J\exp(-tX)J \\
&= \exp(t(-JXJ))
\end{aligned}
$$
와 같다. 법칙의 (7)에 의해 이것이 모든 실수 $t$에서 성립하는 것은 정확히 $X^T = -JXJ$일 때이고, 오른쪽에 $J$를 곱하면 (나)와 같은 말이다.

[[minkowski-form|민코프스키 공간]]의 (1)에 의해 $\eta(Xx, y) + \eta(x, Xy) = \langle JXx, y \rangle + \langle Jx, Xy \rangle = \langle (JX + X^TJ)x, y \rangle$이므로 (나)와 (다)는 같은 말이다.

$X = \begin{pmatrix} a & \mathbf{b}^T \\ \mathbf{c} & D \end{pmatrix}$라 하면 $JX = \begin{pmatrix} -a & -\mathbf{b}^T \\ \mathbf{c} & D \end{pmatrix}$이고 $X^TJ = (JX)^T$이므로
$$
\begin{aligned}
&X^TJ + JX \\
&= \begin{pmatrix} -2a & (\mathbf{c} - \mathbf{b})^T \\ \mathbf{c} - \mathbf{b} & D + D^T \end{pmatrix}
\end{aligned}
$$
이다. 이것이 $O$인 것은 정확히 $a = 0$, $\mathbf{b} = \mathbf{c}$, $D^T = -D$일 때이므로 (나)와 (라)는 같은 말이고, $\mathbf{a} = \mathbf{c}$와 $A = D$는 $X$의 성분이므로 하나로 정해진다.

[[components-of-the-lorentz-group|로런츠 군의 네 성분]]의 (2)에 의해 $\operatorname{SO}^{+}(1, n)$은 $\operatorname{O}(1, n)$에서 단위행렬을 포함하는 경로 성분이므로, [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (4)에 의해 두 군의 리 대수는 같다. 그것이 $\mathbb{R}$ 위의 리 대수라는 것은 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (3)이다. $\mathbb{R}^n$의 표준기저 $\mathbf{e}_1, \dots, \mathbf{e}_n$과 $\mathfrak{so}(n)$의 기저 $A_1, \dots, A_m$을 잡으면, (라)와 그 유일성에 의해 $B_{\mathbf{e}_j}$들과 $\operatorname{diag}(0, A_i)$들을 합친 것이 $\mathfrak{so}(1, n)$의 기저이다. ($n = 1$이면 $\mathfrak{so}(1) = \{O\}$이고 $m = 0$이다.) [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (5)에 의해 $m = \frac{1}{2}n(n - 1)$이므로 차원은 $n + m = \frac{1}{2}n(n + 1)$이다.

**(2)의 증명.** $\chi$에서의 값이 $L(\chi, \mathbf{e})$인 함수 $\gamma$는 [[lorentz-boost|로런츠 부스트]]의 (4)에 의해 군 준동형이고, 성분이 $\cosh \chi$와 $\sinh \chi$의 일차식이므로 연속이다. 따라서 [[one-parameter-subgroup|한 매개변수 부분군]]이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (1)과 (4)에 의해 $\cosh' 0 = 0$이고 $\sinh' 0 = 1$이므로 $\gamma'(0) = B_{\mathbf{e}}$이고, 한 매개변수 부분군의 (2)에 의해 $\gamma(\chi) = \exp(\chi B_{\mathbf{e}})$이다.

$t$에서의 값이 $\operatorname{diag}(1, \exp(tA))$인 함수도 법칙의 (2)와 (6)에 의해 연속인 준동형이고 $0$에서의 미분계수가 $\operatorname{diag}(0, A)$이다. 같은 까닭으로 그 값은 $\exp(t\operatorname{diag}(0, A))$이고, $t = 1$로 둔다.

모든 $\mathbf{a} \in \mathbb{R}^n$은 단위벡터 $\mathbf{e}$와 실수 $\chi$의 곱 $\chi\mathbf{e}$이고 $B_{\chi\mathbf{e}} = \chi B_{\mathbf{e}}$이므로 $\exp(B_{\mathbf{a}})$는 부스트이다. 거꾸로 부스트의 (2)에 의해 모든 부스트는 $L(\chi, \mathbf{e})$ 꼴이다.

**(3)의 증명.** 나누어 적은 행렬을 곱하면
$$
B_{\mathbf{a}}B_{\mathbf{b}} = \operatorname{diag}(\langle \mathbf{a}, \mathbf{b} \rangle,\ \mathbf{a}\mathbf{b}^T)
$$
이므로 첫째 식이 나온다. 또 $A^T = -A$이므로
$$
\begin{aligned}
&\operatorname{diag}(0, A)B_{\mathbf{a}} = \begin{pmatrix} 0 & \mathbf{0}^T \\ A\mathbf{a} & O \end{pmatrix}, \\
&B_{\mathbf{a}}\operatorname{diag}(0, A) = \begin{pmatrix} 0 & (A^T\mathbf{a})^T \\ \mathbf{0} & O \end{pmatrix} \\
&\quad = \begin{pmatrix} 0 & -(A\mathbf{a})^T \\ \mathbf{0} & O \end{pmatrix}
\end{aligned}
$$
이고, 둘을 빼면 $B_{A\mathbf{a}}$이다. 셋째 식은 칸마다 곱한 것이다.

$\mathbf{a}$와 $\mathbf{b}$가 일차종속이면 하나가 다른 하나의 실수배이므로 $\mathbf{a}\mathbf{b}^T = \mathbf{b}\mathbf{a}^T$이다. 거꾸로 $\mathbf{a}\mathbf{b}^T = \mathbf{b}\mathbf{a}^T$이면 이 행렬을 $\mathbf{b}$에 곱해 $\lVert \mathbf{b} \rVert^2\mathbf{a} = \langle \mathbf{a}, \mathbf{b} \rangle\mathbf{b}$를 얻는다. $\mathbf{b} = \mathbf{0}$이거나 $\mathbf{a}$가 $\mathbf{b}$의 실수배이므로 일차종속이다.

**(4)의 증명.** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (ii)에 의해 $\mathfrak{so}(3)$의 원소는 모두 $K_{\mathbf{b}}$로 꼭 한 가지로 쓰이므로 첫 문장은 (1)의 (라)에서 나온다. 첫째 식은 (3)의 셋째 식과 $[K_{\mathbf{a}}, K_{\mathbf{b}}] = K_{\mathbf{a} \times \mathbf{b}}$([[su2-and-so3-lie-algebras|작은 두 리 대수의 비교]]의 (2))에서, 둘째 식은 (3)의 둘째 식과 $K_{\mathbf{a}}\mathbf{b} = \mathbf{a} \times \mathbf{b}$에서 나온다. 셋째 식은 (3)의 첫째 식에서 성분을 견주어 얻는다. $\mathbf{a}\mathbf{b}^T - \mathbf{b}\mathbf{a}^T$의 $(j, k)$ 성분은 $a_jb_k - b_ja_k$이다. $(j, k)$가 $(1, 2)$, $(2, 3)$, $(3, 1)$이면 이것은 차례로 $\mathbf{a} \times \mathbf{b}$의 셋째, 첫째, 둘째 성분이고, $K_{\mathbf{a} \times \mathbf{b}}$의 그 자리의 성분은 그것에 $-1$을 곱한 것이다. 두 행렬은 모두 반대칭이므로 $\mathbf{a}\mathbf{b}^T - \mathbf{b}\mathbf{a}^T = -K_{\mathbf{a} \times \mathbf{b}}$이다.

**(5)의 증명.** $\operatorname{SO}^{+}(1, n)$은 $\operatorname{O}(1, n)$에서 단위행렬을 포함하는 경로 성분이므로 단위행렬의 경로 성분과 지수의 곱의 (1)이다.
:::

## 예시와 반례

:::example[수직인 두 부스트의 괄호]
$n = 2$에서
$$
\begin{aligned}
B_{\mathbf{e}_1} &= \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \\
B_{\mathbf{e}_2} &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
이면
$$
[B_{\mathbf{e}_1}, B_{\mathbf{e}_2}] = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -1 & 0 \end{pmatrix}
$$
입니다. 이 행렬의 $\theta$배의 지수는 공간을 각 $-\theta$만큼 돌리는 회전입니다.
:::

:::example[차원을 세어 보기]
$n = 3$이면 차원이 $6$이고, 부스트의 방향과 크기에 셋, 회전의 축과 각에 셋이 들어갑니다. $n = 2$이면 부스트에 둘, 회전에 하나로 모두 $3$입니다. $n = 1$이면 $\mathfrak{so}(1, 1)$은 $B_{(1)} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 실수배 전체이고 괄호는 모두 $O$입니다.
:::

:::counterexample[부스트 쪽만으로는 부분 리 대수가 되지 않는다]
$n \ge 2$이면 $B_{\mathbf{a}}$ 전체의 집합은 $\mathbb{R}$ 위의 부분공간이지만 괄호에 대해 닫혀 있지 않습니다. 앞의 예에서 $[B_{\mathbf{e}_1}, B_{\mathbf{e}_2}]$는 $O$가 아니면서 $B_{\mathbf{a}}$ 꼴도 아닙니다. 회전 쪽의 $\operatorname{diag}(0, A)$ 전체는 (3)의 셋째 식에 의해 부분 리 대수입니다.
:::

:::counterexample[로런츠 변환이 모두 지수의 곱인 것은 아니다]
$J$와 $P = \operatorname{diag}(1, -1, 1, \dots, 1)$은 $\operatorname{SO}^{+}(1, n)$의 원소가 아니므로 (5)에 의해 $\mathfrak{so}(1, n)$의 원소의 지수를 아무리 곱해도 나오지 않습니다. 리 대수는 단위행렬이 든 조각만 알아봅니다.
:::

## 확인 질문

:::check[$X \in \mathfrak{so}(1, n)$이면 모든 $x$에서 $\eta(Xx, x) = 0$인가?]
그렇습니다. (1)의 (다)에서 $y = x$로 두면 $2\eta(Xx, x) = 0$입니다. 거꾸로 모든 $x$에서 $\eta(Xx, x) = 0$이면 $x$를 $x + y$로 바꾸어 펼쳐 (다)를 얻습니다.
:::

:::check[$\Lambda \in \operatorname{O}(1, n)$이고 $X \in \mathfrak{so}(1, n)$이면 $\Lambda X\Lambda^{-1}$도 $\mathfrak{so}(1, n)$의 원소인가?]
그렇습니다. 행렬군의 리 대수의 (2)입니다. 다만 나뉜 꼴은 섞입니다. 예컨대 $n \ge 2$이고 $\Lambda = L(\chi, \mathbf{e}_1)$이면 $\Lambda B_{\mathbf{e}_2}\Lambda^{-1} = \cosh \chi\, B_{\mathbf{e}_2} + \sinh \chi\, [B_{\mathbf{e}_1}, B_{\mathbf{e}_2}]$이므로, $\chi \ne 0$이면 회전 쪽의 행렬이 섞여 나옵니다.
:::
