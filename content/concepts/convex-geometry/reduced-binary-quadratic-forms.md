---
title: 축소 이항이차형식과 류의 유한성
title_en: Reduced Binary Quadratic Forms and Finiteness of Classes
aliases: [축소 이항이차형식, 축소형식, 정수 계수 이항이차형식, 고유동치, 이항이차형식의 류, reduced binary quadratic form, proper equivalence, classes of binary quadratic forms]
kind: theorem
field: convex-geometry
msc: ["11E16", "11H55", "11E12"]
level: undergrad
summary: "ax² + bxy + cy² 꼴의 정수 계수 양의 정부호 이차형식은 행렬식이 1 인 정수행렬로 변수를 바꾸어 |b| ≤ a ≤ c 인 축소형식으로 만들 수 있고, 경계에서 b 의 부호를 정하면 축소형식은 류마다 하나뿐이다. 4ac − b² 의 값을 정하면 류는 유한 개이다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, finite-set, subset-of-finite-set, matrix-product, equivalence-relation, positive-definite-matrix, linear-combination-and-span, quadratic-form, modular-group-is-a-free-product, gauss-reduced-basis-in-the-plane, gram-matrix-of-a-lattice]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "4.2절, Lemma 4.6 과 Theorem 4.8, pp.59–60"
    checked: original
    note: "n 차원의 비퇴화 정수 대칭행렬에 대한 결과이다. 모든 행렬은 에르미트 축소 행렬과 정수 동치이고, 행렬식을 정하면 정수 성분의 에르미트 축소 행렬은 유한 개이다. 이 항목의 (3)은 두 변수이고 양의 정부호인 경우에 해당하며, 행렬식이 1 인 정수행렬만 쓰고 직접 계산으로 증명한다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 Reduced bases 절, 2차원 격자의 reduced basis 의 정의, chapter02-basis-reduction.tex:181–187"
    checked: original
    note: "축소의 두 부등식 |b| ≤ a ≤ c 는 이 정의를 그람 행렬의 성분으로 적은 것이다. 경계에서 b ≥ 0 으로 정하는 조건은 이 정의에 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$a$, $b$, $c$가 정수일 때 $(x, y) \in \mathbb{R}^2$에서의 값이 $ax^2 + bxy + cy^2$인 함수를 $f = [a, b, c]$로 쓰고 **정수 계수 이항이차형식**이라 한다. 이것은 행렬
$$
S_f = \begin{pmatrix} a & b/2 \\ b/2 & c \end{pmatrix}
$$
의 [[quadratic-form|이차형식]]이다. $D(f) = 4ac - b^2 = 4\det S_f$로 둔다. $S_f$가 [[positive-definite-matrix|양의 정부호]]일 때 $f$를 **양의 정부호**라 한다. 이것은 정확히 $a > 0$이고 $D(f) > 0$일 때이다. $SL_2(\mathbb{Z})$는 성분이 정수이고 행렬식이 $1$인 $2 \times 2$ 행렬 전체의 [[modular-group-is-a-free-product|군]]이다.

**고유동치.** 정수 계수 이항이차형식 $f$와 $f'$이 **고유동치**(properly equivalent)인 것은 정확히 $S_{f'} = P^T S_f P$인 $P \in SL_2(\mathbb{Z})$가 있을 때이다. $P = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$로 쓰면 이것은 모든 $x$, $y$에서
$$
f'(x, y) = f(px + qy,\ rx + sy)
$$
라는 뜻이다. 고유동치는 [[equivalence-relation|동치관계]]이고, 양의 정부호인 정수 계수 이항이차형식의 고유동치류를 **류**(class)라 한다.

**축소형식.** 양의 정부호인 $f = [a, b, c]$가 **축소형식**(reduced form)인 것은 정확히 다음 두 조건을 만족할 때이다.

- $|b| \le a \le c$이다.
- $|b| = a$이거나 $a = c$이면 $b \ge 0$이다.

다음이 성립한다. $f$, $f'$은 양의 정부호인 정수 계수 이항이차형식이다.

1. (변하지 않는 것) $f$와 $f'$이 고유동치이면 $D(f) = D(f')$이고, 정수 $x$, $y$에서 $f$가 갖는 값 전체의 집합은 $f'$이 갖는 값 전체의 집합과 같다.
2. (류마다 하나) $f$와 고유동치인 축소형식이 정확히 하나 있다. 따라서 $f$와 $f'$이 고유동치인 것은 정확히 둘과 고유동치인 축소형식이 같을 때이다.
3. (유한성) $f = [a, b, c]$가 축소형식이고 $D = D(f)$이면 $ac \le \dfrac{D}{3}$이고 $a \le \sqrt{\dfrac{D}{3}}$이다. 따라서 자연수 $D$마다 $D(f) = D$인 류는 유한 개이다.
4. (최솟값) $f = [a, b, c]$가 축소형식이면 $a$는 $f(x, y)$가 둘 다 $0$은 아닌 정수 $x$, $y$에서 갖는 값의 최솟값이고, $c$는 $f(x, y)$가 $y \ne 0$인 정수 $x$, $y$에서 갖는 값의 최솟값이다.
:::

:::english
For integers $a$, $b$, $c$ the function with value $ax^2 + bxy + cy^2$ at $(x, y) \in \mathbb{R}^2$ is denoted $f = [a, b, c]$ and called an **integral binary quadratic form**. It is the quadratic form of
$$
S_f = \begin{pmatrix} a & b/2 \\ b/2 & c \end{pmatrix}.
$$
Put $D(f) = 4ac - b^2 = 4\det S_f$. We call $f$ **positive definite** if $S_f$ is positive definite, that is, if and only if $a > 0$ and $D(f) > 0$. $SL_2(\mathbb{Z})$ is the group of $2 \times 2$ integer matrices of determinant $1$.

**Proper equivalence.** Integral binary quadratic forms $f$ and $f'$ are **properly equivalent** if and only if $S_{f'} = P^T S_f P$ for some $P \in SL_2(\mathbb{Z})$. With $P = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$ this means that for all $x$, $y$
$$
f'(x, y) = f(px + qy,\ rx + sy).
$$
Proper equivalence is an equivalence relation, and a proper equivalence class of positive definite integral binary quadratic forms is called a **class**.

**Reduced forms.** A positive definite $f = [a, b, c]$ is **reduced** if and only if both of the following hold.

- $|b| \le a \le c$.
- If $|b| = a$ or $a = c$, then $b \ge 0$.

The following hold, where $f$, $f'$ are positive definite integral binary quadratic forms.

1. (Invariants) If $f$ and $f'$ are properly equivalent, then $D(f) = D(f')$, and $f$ and $f'$ take the same set of values at integers $x$, $y$.
2. (One in each class) There is exactly one reduced form properly equivalent to $f$. Hence $f$ and $f'$ are properly equivalent if and only if the reduced forms properly equivalent to them coincide.
3. (Finiteness) If $f = [a, b, c]$ is reduced and $D = D(f)$, then $ac \le \dfrac{D}{3}$ and $a \le \sqrt{\dfrac{D}{3}}$. Hence for each natural number $D$ there are only finitely many classes with $D(f) = D$.
4. (Minima) If $f = [a, b, c]$ is reduced, then $a$ is the minimum of $f(x, y)$ over integers $x$, $y$ not both $0$, and $c$ is the minimum of $f(x, y)$ over integers $x$, $y$ with $y \ne 0$.
:::

## 직관

$5x^2 + 4xy + y^2$과 $x^2 + y^2$처럼 겉모습이 다른 두 형식도 변수를 바꾸면 서로 옮겨질 수 있습니다. 정수 $x$, $y$에서 어떤 값이 나오는지만 보고 싶다면, 정수를 정수로 하나씩 짝짓는 변수 바꾸기로 얻는 형식은 모두 같은 것으로 보아도 됩니다. 문제는 두 형식이 그런 관계인지 어떻게 아느냐입니다.

답은 대표를 하나 정하는 것입니다. 분수를 기약분수로 고쳐 비교하듯이, 형식을 축소형식으로 고쳐 비교합니다. 격자로 말하면 $[a, b, c]$는 $\lVert b_1 \rVert^2 = a$, $2\langle b_1, b_2 \rangle = b$, $\lVert b_2 \rVert^2 = c$인 $\mathbb{Z}$-기저를 적어 놓은 것이고, 축소형식으로 고치는 일은 기저를 가우스 축소 기저로 바꾸는 일입니다. $a$와 $c$가 가장 작은 값들로 정해지므로 대표가 하나로 정해집니다.

유한성은 크기를 비교하는 것만으로 나옵니다. $|b|$가 $a$와 $c$보다 크지 않으니 $4ac - b^2$은 $3ac$ 이상이고, 그 값을 정해 두면 $a$와 $c$를 크게 잡을 수 없습니다.

## 증명

:::idea
있다는 것은 [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]]의 (1)에서 얻고 부호만 고칩니다. 하나뿐이라는 것은 $a$와 $c$가 격자의 가장 짧은 길이로 정해진다는 같은 항목의 (2)에서 얻습니다. 남는 것은 $b$의 부호입니다.
:::

:::hint
$b' = -b \ne 0$인 두 축소형식이 고유동치라고 해 보십시오. 둘째 조건 때문에 $|b| < a < c$입니다. 노름의 제곱이 $a$인 벡터는 몇 개입니까?
:::

:::proof
**정의에 적은 것.** 양의 정부호 행렬의 (10)의 (iii)에 의해 $S_f$가 양의 정부호인 것은 정확히 $\det S_f > 0$이고 $a + c > 0$일 때이다. $D(f) > 0$이면 $4ac > b^2 \ge 0$이므로 $a$와 $c$는 부호가 같고, $a + c > 0$과 $a > 0$은 동치이다. $P^T S_f P$를 이차형식으로 읽은 식은 이차형식의 (5)이다. 거꾸로 두 형식의 모든 값이 같으면 $x^2$, $xy$, $y^2$의 계수가 같으므로 행렬도 같다. $S_f = I^T S_f I$이고, $S_{f'} = P^T S_f P$이면 $S_f = (P^{-1})^T S_{f'} P^{-1}$이며, $S_{f''} = Q^T S_{f'} Q$이면 $S_{f''} = (PQ)^T S_f PQ$이다. $SL_2(\mathbb{Z})$는 군이므로 고유동치는 동치관계이다.

**1의 증명.** $\det P = 1$이므로 $\det S_{f'} = \det S_f$이다. $f'(x, y) = f(px + qy, rx + sy)$이므로 $f'$이 정수에서 갖는 값은 $f$도 정수에서 갖는다. 고유동치는 대칭적이므로 거꾸로도 성립한다.

**격자로 옮기기.** $f = [a, b, c]$라 하자. [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (3)에 의해 $S_f = B^T B$인 가역행렬 $B$가 있다. $B$의 열을 $b_1, b_2$라 하고 $\mathfrak{L}$을 이것이 정하는 $\mathbb{R}^2$의 격자라 하면
$$
\begin{aligned}
\lVert b_1 \rVert^2 &= a, \quad 2\langle b_1, b_2 \rangle = b, \\
\lVert b_2 \rVert^2 &= c, \\
\lVert xb_1 + yb_2 \rVert^2 &= f(x, y)
\end{aligned}
$$
이다. $P \in SL_2(\mathbb{Z})$이면 $BP$의 열도 $\mathfrak{L}$의 $\mathbb{Z}$-기저이고, $S_{f'} = P^T S_f P$이면 $S_{f'} = (BP)^T(BP)$이다. $f$가 $|b| \le a \le c$를 만족하는 것은 정확히 $b_1, b_2$가 [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]일 때이다.

**4의 증명.** $f$가 축소형식이면 $b_1, b_2$는 가우스 축소 기저이다. 그 항목의 (2)에 의해 $b_1$은 가장 짧은 벡터이고, $b_2$는 $\operatorname{span}(b_1)$에 들지 않는 $\mathfrak{L}$의 원소 가운데 노름이 가장 작다. $xb_1 + yb_2$가 $\operatorname{span}(b_1)$에 들지 않는 것은 정확히 $y \ne 0$일 때이므로 적은 대로이다.

**2의 증명.** (있다) 가우스 축소 기저의 (1)에 의해 $\mathfrak{L}$의 가우스 축소 기저 $v_1, v_2$가 있다. 격자의 $\mathbb{Z}$-기저를 $\mathbb{Z}$-기저로 바꾸는 행렬이므로 $(v_1, v_2)$를 열로 하는 행렬은 $\det P = 1$이거나 $\det P = -1$인 정수행렬 $P$로 $BP$이다. $\det P = -1$이면 $v_2$를 $-v_2$로 바꾼다. 그래도 가우스 축소 기저이고 $\det P = 1$이 된다. 이렇게 얻은 $f_1 = [a_1, h_1, c_1]$은 $f$와 고유동치이고 $|h_1| \le a_1 \le c_1$이다. $f_1$의 계수는 $f_1(1, 0)$, $f_1(0, 1)$, $f_1(1, 1) - f_1(1, 0) - f_1(0, 1)$이므로 정수이다. $f_1$이 둘째 조건을 만족하지 않으면 $h_1 < 0$이고 다음 둘 가운데 하나이다.

- $h_1 = -a_1$이다. $f_1(x + y, y) = a_1x^2 + (2a_1 + h_1)xy + (a_1 + h_1 + c_1)y^2$이므로 $f_1$은 $[a_1, a_1, c_1]$과 고유동치이다.
- $a_1 = c_1$이다. $f_1(-y, x) = c_1x^2 - h_1xy + a_1y^2$이므로 $f_1$은 $[a_1, -h_1, a_1]$과 고유동치이다.

쓴 행렬 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$의 행렬식은 $1$이고, 얻은 두 형식은 모두 축소형식이다.

(하나뿐이다) 축소형식 $f = [a, b, c]$와 $f' = [a', b', c']$이 고유동치이고 $S_{f'} = P^T S_f P$라 하자. $b_1, b_2$를 $f$로 옮긴 격자의 기저라 하고, $BP$의 열을 $b_1', b_2'$이라 하자. 둘 다 같은 격자 $\mathfrak{L}$의 가우스 축소 기저이므로 그 항목의 (2)에 의해 $a = \lambda_1(\mathfrak{L})^2 = a'$, $c = \lambda_2(\mathfrak{L})^2 = c'$이다. (1)에 의해 $D(f) = D(f')$이므로 $b^2 = b'^2$이다.

$b' \ne b$라고 가정하자. $b' = -b \ne 0$이므로 $b$와 $b'$ 가운데 하나는 음수이다. $|b| = |b'|$이고 두 형식의 $a$와 $c$가 같으므로 축소형식의 둘째 조건에 의해 $|b| < a < c$이다. $b_1' = xb_1 + yb_2$로 쓰면 $f(x, y) = a < c$이므로 (4)에 의해 $y = 0$이고 $ax^2 = a$이다. 따라서 $\varepsilon \in \{1, -1\}$로 $b_1' = \varepsilon b_1$이다. $P$의 첫째 열이 $(\varepsilon, 0)$이고 $\det P = 1$이므로 $b_2' = kb_1 + \varepsilon b_2$인 정수 $k$가 있다. $\lVert b_2' \rVert^2 = c$에서 $ak^2 + \varepsilon bk = 0$, 곧 $k(ak + \varepsilon b) = 0$이다. $|b| < a$이므로 $k \ne 0$이면 $|ak| > |b|$이고 $ak + \varepsilon b \ne 0$이다. 따라서 $k = 0$이고 $b' = 2\langle \varepsilon b_1, \varepsilon b_2 \rangle = b$가 되어 모순이다.

뒤 문장은 고유동치가 동치관계라는 것에서 나온다.

**3의 증명.** $|b| \le a \le c$이므로 $b^2 \le a^2 \le ac$이다. 따라서 $D = 4ac - b^2 \ge 3ac \ge 3a^2$이다. $D$를 정하면 $a \ge 1$, $c \ge 1$이고 $ac \le D/3$인 정수 $a$, $c$는 유한 개이고, 그마다 $|b| \le a$인 정수 $b$도 유한 개이다. (2)에 의해 류의 개수는 축소형식의 개수이다.
:::

## 예시와 반례

:::example[$D = 23$인 류]
$a \le \sqrt{23/3} < 2.8$이므로 $a$는 $1$이나 $2$입니다. $4ac = 23 + b^2$에서 $b$는 홀수입니다. $a = 1$이면 $b = 1$, $c = 6$이고, $a = 2$이면 $b = \pm 1$, $c = 3$입니다. 축소형식은 $[1, 1, 6]$, $[2, 1, 3]$, $[2, -1, 3]$이고 류는 세 개입니다. 뒤의 둘은 $x$를 $-x$로 바꾸면 서로 옮겨지지만 그 변수 바꾸기의 행렬식은 $-1$이고, (2)에 의해 고유동치가 아닙니다.
:::

:::counterexample[둘째 조건을 뺀 축소형식]
$|b| \le a \le c$만 요구하면 대표가 하나로 정해지지 않습니다. $[2, 2, 3]$과 $[2, -2, 3]$은 모두 이 부등식을 만족하고, $2(x - y)^2 + 2(x - y)y + 3y^2 = 2x^2 - 2xy + 3y^2$이므로 고유동치입니다. 축소형식은 앞의 것뿐입니다.
:::

## 확인 질문

:::check[$[5, 4, 1]$과 고유동치인 축소형식은 무엇인가?]
$D = 20 - 16 = 4$입니다. $a \le \sqrt{4/3} < 1.2$이므로 $a = 1$이고, $4c = 4 + b^2$이고 $|b| \le 1$이므로 $b = 0$, $c = 1$입니다. $D = 4$인 축소형식은 $[1, 0, 1]$뿐이니 답은 $[1, 0, 1]$입니다. 실제로 $5x^2 + 4xy + y^2 = x^2 + (2x + y)^2$입니다.
:::

:::check[$D(f) = 4ac - b^2$이 $5$나 $6$인 정수 계수 이항이차형식이 있는가?]
없습니다. $b$가 짝수이면 $b^2$은 $4$의 배수이고, 홀수이면 $4$로 나눈 나머지가 $1$입니다. 따라서 $4ac - b^2$을 $4$로 나눈 나머지는 $0$이나 $3$입니다. $5$와 $6$의 나머지는 $1$과 $2$입니다.
:::
