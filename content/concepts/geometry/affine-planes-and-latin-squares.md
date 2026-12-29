---
title: 아핀평면과 직교하는 라틴 방진
title_en: Affine Planes and Orthogonal Latin Squares
aliases: [아핀평면과 라틴 방진, 완전한 직교 라틴 방진계, 사영평면과 라틴 방진, complete set of mutually orthogonal Latin squares, affine planes and MOLS]
kind: theorem
field: geometry
msc: ["51E15", "05B15"]
level: undergrad
summary: 위수 n인 유한 아핀평면의 점을 평행류마다 어느 직선 위에 있는지로 적으면 서로 직교하는 라틴 방진 n − 1개가 되고, 거꾸로 그런 방진에서 평면을 얻는다. 따라서 평면이 없는 위수에는 서로 직교하는 라틴 방진 n − 1개도 없다.
proof: full
requires: [set, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, congruence-modulo-n, sum-of-two-squares-for-primes, finite-projective-plane, bruck-ryser-theorem, latin-square, orthogonal-latin-squares, bound-on-orthogonal-latin-squares, latin-squares-from-finite-fields, existence-of-orthogonal-latin-squares, net-and-its-binary-code, no-orthogonal-latin-squares-of-order-six, finite-affine-plane, affine-and-projective-planes]
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Proposition 17.8과 그 증명, p.181–182; 18.3절, Remark 18.3, p.197"
    checked: original
    note: "Proposition 17.8 은 위수 k 인 아핀평면이 좌표가 k + 1 개이고 거리가 k 인 MDS 부호, 곧 서로 직교하는 라틴 방진 k − 1 개와 대응한다는 명제이다. 출처의 그 부호는 이 항목의 좌표가 n + 1 개인 직교 배열과 같은 것이다. 증명은 부호의 원소를 점으로, 한 좌표의 값을 정한 부분집합을 직선으로 삼고, 거꾸로 평행류마다 직선에 번호를 붙여 점을 번호의 열로 적는다. (1)과 (2)의 방법이 이것이다. 출처는 번호를 쓰고 이 항목은 직선 자체를 기호로 쓴다. (3)은 두 방법이 서로 되돌린다는 것을 따로 적은 것이다. Remark 18.3 은 위수 14, 21, 22 의 사영평면이 없다는 것을 브루크–라이저–촐라 정리에서, 위수 6 의 사영평면이 없다는 것을 위수 6 인 직교하는 라틴 방진 두 개가 없다는 것에서 얻는다. (5)의 (ii)의 증명은 위수 6 에 대해 이 방법도 함께 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, p.A-5 의 아핀평면과 그물, Theorem A.0.1 과 증명 pp.A-7–A-8, Example A.0.4 pp.A-9–A-10"
    checked: original
    note: "위수 n 인 아핀평면이 묶음이 n + 1 개인 그물과 같고, 위수 n 인 아핀평면과 사영평면이 있는 것이 서로 직교하는 라틴 방진 n − 1 개가 있는 것과 같다는 정리이다. (4)이다. 증명은 점과 직선의 행렬을 순열행렬로 나누어 방진을 읽고, 거꾸로 방진의 행을 순열행렬로 바꾼다. (1)과 (2)이고, 이 항목은 직선과 칸으로 바로 적는다. Example A.0.4 의 위수 3 인 그물과 두 방진은 예시 '위수 3의 두 방진에서 평면으로'의 방진의 기호에 1 을 더한 것이다."
  - ref: ward-thirty-six-officers
    loc: "No affine plane of order 6, pp.6–7"
    checked: original
    note: "위수 6 인 아핀평면이 있으면 평행류 네 개가 (6, 4)-그물이 되므로 그런 평면이 없다고 적고, 이어 평행사변형의 대각선으로 따로 증명한다. 앞의 것이 (5)의 (ii)에서 위수 6 을 다루는 둘째 방법에 해당한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Example 4.3.10 p.80"
    checked: original
    note: "위수 3 인 i + j 와 2i + j 의 두 방진이다. 예시 '위수 3의 두 방진에서 평면으로'의 L₁, L₂ 와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 $2$ 이상인 자연수라 하자. 위수 $n$인 유한 아핀평면과 평행, 평행류는 [[finite-affine-plane|유한 아핀평면]]의 것이고, 위수 $n$인 유한 사영평면은 [[finite-projective-plane|유한 사영평면]]의 것이다. 라틴 방진과 행, 열, 기호, 칸은 [[latin-square|라틴 방진]]의 것이고, 직교 배열과 그 좌표, 기호의 집합, 서로 직교하는 라틴 방진, "위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. 다음이 성립한다.

1. (평면에서 배열과 방진으로) $(X, \mathcal{L})$이 위수 $n$인 유한 아핀평면이라 하자. 평행류 $n + 1$개를 겹치지 않게 모두 늘어놓아 $\Pi_1, \dots, \Pi_{n+1}$이라 하고, $x \in X$를 지나는 $\Pi_i$의 하나뿐인 직선을 $[x]_i$로 쓰자.
   - (i) $\Phi(x) = ([x]_1, \dots, [x]_{n+1})$이라 하면 $\Phi$는 단사이고, 그 상 $\mathcal{A} = \Phi(X)$는 기호의 집합이 차례로 $\Pi_1, \dots, \Pi_{n+1}$이고 위수가 $n$인 직교 배열이다.
   - (ii) $1 \le k \le n - 1$이고 $L \in \Pi_1$, $M \in \Pi_2$일 때, $L$과 $M$이 만나는 점을 지나는 $\Pi_{k+2}$의 직선을 $L_k(L, M)$이라 하자. 그러면 $L_k : \Pi_1 \times \Pi_2 \to \Pi_{k+2}$($1 \le k \le n - 1$)는 위수 $n$인 서로 직교하는 라틴 방진 $n - 1$개이다.
2. (배열과 방진에서 평면으로) $\mathcal{A}$가 기호의 집합이 $X_1, \dots, X_{n+1}$이고 좌표가 $n + 1$개이며 위수가 $n$인 직교 배열이라 하자. $1 \le i \le n + 1$과 $a \in X_i$마다
   $$
   \begin{aligned}
   \ell_{i,a} = \{&(a_1, \dots, a_{n+1}) \in \mathcal{A} : \\
   &a_i = a\}
   \end{aligned}
   $$
   라 하자.
   - (i) $\mathcal{A}$를 점의 집합으로, 이 $\ell_{i,a}$ 전체를 직선의 집합으로 하는 쌍은 위수 $n$인 유한 아핀평면이다. $(i, a) \ne (j, b)$이면 $\ell_{i,a} \ne \ell_{j,b}$이고, 평행류는 $i$마다 $\{\ell_{i,a} : a \in X_i\}$ 하나씩이다.
   - (ii) $L_k : X \times Y \to S_k$($1 \le k \le n - 1$)가 위수 $n$인 서로 직교하는 라틴 방진이라 하자. 칸의 집합 $X \times Y$를 점의 집합으로 하고, 행마다 그 행의 칸 전체, 열마다 그 열의 칸 전체, $k$와 $s \in S_k$마다 $L_k(x, y) = s$인 칸 $(x, y)$ 전체를 직선으로 하면 위수 $n$인 유한 아핀평면이다.
3. (서로 되돌리기)
   - (i) (1)의 $\mathcal{A}$로 (2)의 (i)의 평면을 만들면, $\Phi : X \to \mathcal{A}$는 $\mathcal{L}$의 직선 전체를 그 평면의 직선 전체로 옮기는 전단사이다. $L \in \Pi_i$의 상은 $\ell_{i,L}$이다.
   - (ii) (2)의 (i)의 평면에서 $\Pi_i = \{\ell_{i,a} : a \in X_i\}$로 놓고 (1)의 (i)을 하면, 얻는 배열은 $\mathcal{A}$에서 $i$번째 좌표의 기호 $a$의 이름을 $\ell_{i,a}$로 바꾼 것이다.
4. (있는 위수가 같다) 다음 네 조건은 서로 같다.
   - (i) 위수 $n$인 유한 아핀평면이 있다.
   - (ii) 위수 $n$인 유한 사영평면이 있다.
   - (iii) 좌표가 $n + 1$개이고 위수가 $n$인 직교 배열이 있다.
   - (iv) 위수 $n$인 서로 직교하는 라틴 방진 $n - 1$개가 있다.
5. (없는 위수)
   - (i) $n \equiv 1 \pmod 4$이거나 $n \equiv 2 \pmod 4$이고 $n$이 [[sum-of-two-squares-for-primes|두 제곱수의 합]]이 아니면, 위수 $n$인 서로 직교하는 라틴 방진 $n - 1$개는 없다.
   - (ii) 특히 $n$이 $6$, $14$, $21$, $22$ 가운데 하나이면 없다.
   - (iii) $n$이 $14$, $21$, $22$ 가운데 하나이면, 위수 $n$인 직교하는 라틴 방진 두 개는 있지만 위수 $n$인 서로 직교하는 라틴 방진 $n - 1$개는 없다.
:::

:::english
Let $n \ge 2$ be a natural number. The following hold.

1. (From planes to arrays and squares) Let $(X, \mathcal{L})$ be a finite affine plane of order $n$. List its $n + 1$ parallel classes without repetition as $\Pi_1, \dots, \Pi_{n+1}$, and write $[x]_i$ for the unique line of $\Pi_i$ through $x \in X$.
   - (i) Put $\Phi(x) = ([x]_1, \dots, [x]_{n+1})$. Then $\Phi$ is injective, and its image $\mathcal{A} = \Phi(X)$ is an orthogonal array of order $n$ with symbol sets $\Pi_1, \dots, \Pi_{n+1}$.
   - (ii) For $1 \le k \le n - 1$, $L \in \Pi_1$ and $M \in \Pi_2$, let $L_k(L, M)$ be the line of $\Pi_{k+2}$ through the point where $L$ and $M$ meet. Then the maps $L_k : \Pi_1 \times \Pi_2 \to \Pi_{k+2}$ ($1 \le k \le n - 1$) are $n - 1$ mutually orthogonal Latin squares of order $n$.
2. (From arrays and squares to planes) Let $\mathcal{A}$ be an orthogonal array of order $n$ with $n + 1$ coordinates and symbol sets $X_1, \dots, X_{n+1}$. For $1 \le i \le n + 1$ and $a \in X_i$ let $\ell_{i,a}$ be the set of all $\alpha \in \mathcal{A}$ whose $i$th entry is $a$.
   - (i) The set $\mathcal{A}$ of points together with the set of all $\ell_{i,a}$ as lines is a finite affine plane of order $n$. If $(i, a) \ne (j, b)$ then $\ell_{i,a} \ne \ell_{j,b}$, and the parallel classes are the sets $\{\ell_{i,a} : a \in X_i\}$, one for each $i$.
   - (ii) Let $L_k : X \times Y \to S_k$ ($1 \le k \le n - 1$) be mutually orthogonal Latin squares of order $n$. Take the set $X \times Y$ of cells as the set of points, and take as lines the set of cells of each row, the set of cells of each column, and, for each $k$ and each $s \in S_k$, the set of cells $(x, y)$ with $L_k(x, y) = s$. This is a finite affine plane of order $n$.
3. (Inverse constructions)
   - (i) If the plane of (2)(i) is formed from the array $\mathcal{A}$ of (1), then $\Phi : X \to \mathcal{A}$ is a bijection carrying the set of all lines in $\mathcal{L}$ onto the set of all lines of that plane. The image of $L \in \Pi_i$ is $\ell_{i,L}$.
   - (ii) If (1)(i) is applied to the plane of (2)(i) with $\Pi_i = \{\ell_{i,a} : a \in X_i\}$, the resulting array is obtained from $\mathcal{A}$ by renaming each symbol $a$ in the $i$th coordinate as $\ell_{i,a}$.
4. (The same orders) The following four conditions are equivalent.
   - (i) There is a finite affine plane of order $n$.
   - (ii) There is a finite projective plane of order $n$.
   - (iii) There is an orthogonal array of order $n$ with $n + 1$ coordinates.
   - (iv) There are $n - 1$ mutually orthogonal Latin squares of order $n$.
5. (Orders that do not occur)
   - (i) If $n \equiv 1 \pmod 4$ or $n \equiv 2 \pmod 4$, and $n$ is not a sum of two squares, then there are no $n - 1$ mutually orthogonal Latin squares of order $n$.
   - (ii) In particular there are none if $n$ is one of $6$, $14$, $21$, $22$.
   - (iii) If $n$ is one of $14$, $21$, $22$, there are two orthogonal Latin squares of order $n$, but there are no $n - 1$ mutually orthogonal Latin squares of order $n$.
:::

## 직관

좌표평면의 점을 가로 좌표와 세로 좌표로 적는 것은, 그 점이 어느 세로선과 어느 가로선 위에 있는지를 적는 것입니다. 아핀평면에는 방향이 둘보다 많습니다. 평행류가 $n + 1$개이니 점마다 "첫째 방향에서는 이 직선, 둘째 방향에서는 저 직선"이라고 $n + 1$번 적을 수 있습니다.

방향이 다른 두 직선은 꼭 한 점에서 만나므로, 이 가운데 두 항만 알아도 점이 정해지고 나머지 항도 정해집니다. 어느 두 좌표의 값을 정해도 원소가 꼭 하나라는 것이 바로 직교 배열의 조건입니다. 두 방향을 골라 행과 열로 삼으면 나머지 $n - 1$개의 방향이 저마다 칸에 기호를 적은 표, 곧 라틴 방진이 됩니다.

거꾸로 방진에서 출발하면 칸이 점이고, 같은 행, 같은 열, 어떤 방진에서 같은 기호를 가진 칸들이 직선입니다. 방진이 직교한다는 것은 서로 다른 두 칸이 두 직선 위에 함께 놓이지 않는다는 뜻입니다. 두 칸이 적어도 한 직선 위에는 있다는 것까지 얻으려면 방진이 모자라지 않아야 하고, 그 개수가 꼭 $n - 1$입니다. [[bound-on-orthogonal-latin-squares|서로 직교하는 라틴 방진의 개수의 상한]]인 $n - 1$에 닿는 방진들이 있다는 것과 평면이 있다는 것은 같은 말인 셈입니다. [[net-and-its-binary-code|그물]]의 말로는, 평행류를 늘어놓은 위수 $n$의 아핀평면은 평행한 직선의 묶음이 $n + 1$개인 그물입니다.

## 증명

:::idea
점을 그 점이 놓인 직선들의 열로 적는다. 평행하지 않은 두 직선이 한 점에서 만난다는 것이 직교 배열의 조건이 되고, 좌표가 $n + 1$개인 배열의 서로 다른 두 원소가 꼭 한 좌표에서 같다는 것이 두 점을 지나는 직선이 하나라는 조건이 된다.
:::

:::hint
$i \ne j$이면 $x$를 $([x]_i, [x]_j)$로 보내는 함수 $X \to \Pi_i \times \Pi_j$는 전단사입니까?
:::

:::hint
(2)에서 두 원소를 함께 담은 $\ell_{i,a}$를 찾는 것은 두 원소의 항이 같은 좌표를 찾는 것입니다. 상한 항목의 (2)는 그런 좌표가 몇 개라고 합니까?
:::

:::proof
**(1)의 증명.** 유한 아핀평면의 (4)에 의해 평행류는 $n + 1$개이고, 저마다 직선이 $n$개이며, $[x]_i$는 정확히 하나이다. $1 \le i < j \le n + 1$이라 하자. $L \in \Pi_i$, $M \in \Pi_j$이면 $L$과 $M$은 평행하지 않으므로 같은 항목의 (2)에 의해 정확히 한 점에서 만난다. $[x]_i = L$이고 $[x]_j = M$인 것은 정확히 $x \in L \cap M$일 때이므로, $x$를 $([x]_i, [x]_j)$로 보내는 함수 $X \to \Pi_i \times \Pi_j$는 전단사이다. 따라서 $\Phi$는 단사이고, $\Phi : X \to \mathcal{A}$는 전단사이다. 앞의 함수는 $\Phi$를 한 다음 $i$번째 항과 $j$번째 항을 고르는 함수 $\mathcal{A} \to \Pi_i \times \Pi_j$를 한 것이므로, 뒤의 함수도 전단사이다. 그러므로 $\mathcal{A}$는 직교 배열이고 (i)이 성립한다.

직교하는 라틴 방진과 직교 배열의 (2)의 (ii)에 의해, $\mathcal{A}$는 $\Pi_1 \times \Pi_2$에서 $\Pi_3, \dots, \Pi_{n+1}$로 가는 서로 직교하는 라틴 방진 $n - 1$개를 정한다. $L \in \Pi_1$, $M \in \Pi_2$이고 $x$가 둘이 만나는 점이면 첫 두 항이 $L$, $M$인 $\mathcal{A}$의 원소는 $\Phi(x)$이다. 그 $k + 2$번째 항은 $[x]_{k+2} = L_k(L, M)$이므로 그 방진들이 (ii)의 $L_k$이다.

**(2)의 증명.** (i) 직교하는 라틴 방진과 직교 배열의 (3)의 (i)에 의해 $|\mathcal{A}| = n^2$이고, $i \ne j$이면 $a \in X_i$와 $b \in X_j$마다 $\ell_{i,a} \cap \ell_{j,b}$의 원소는 정확히 하나이다. $\ell_{i,a}$에 대하여 $i$와 다른 좌표 $j$를 하나 잡으면, $j$번째 항을 고르는 함수 $\ell_{i,a} \to X_j$는 전단사이므로 $|\ell_{i,a}| = n$이다.

$(i, a) \ne (j, b)$라 하자. $i = j$이면 $a \ne b$이므로 $\ell_{i,a} \cap \ell_{j,b} = \emptyset$이다. $i \ne j$이면 두 집합의 교집합은 원소가 하나이다. $n \ge 2$이므로 어느 경우에나 $\ell_{i,a} \ne \ell_{j,b}$이고, 두 집합이 만나지 않는 것은 정확히 $i = j$일 때이다.

$\alpha, \beta \in \mathcal{A}$가 서로 다르다고 하자. 배열의 좌표가 $n + 1$개이므로 [[bound-on-orthogonal-latin-squares|서로 직교하는 라틴 방진의 개수의 상한]]의 (2)에 의해 $\alpha$와 $\beta$의 항이 같은 좌표가 정확히 하나 있다. 그 좌표가 $i$이고 같은 항이 $a$이면, $\alpha$와 $\beta$를 모두 담은 직선은 $\ell_{i,a}$ 하나뿐이다. 따라서 위수 $n$인 유한 아핀평면이고, 평행류는 $i$마다 $\{\ell_{i,a} : a \in X_i\}$이다.

(ii) $(x, y)$를 $(x, y, L_1(x, y), \dots, L_{n-1}(x, y))$로 보내는 함수를 $\Psi$라 하자. 직교하는 라틴 방진과 직교 배열의 (2)의 (i)에 의해 $\Psi$의 상은 좌표가 $n + 1$개이고 위수가 $n$인 직교 배열이고, $\Psi$는 첫 두 항이 $x$, $y$이므로 단사이다. 행 $x$의 칸 전체, 열 $y$의 칸 전체, $L_k$의 기호가 $s$인 칸 전체의 $\Psi$에 의한 상은 차례로 $\ell_{1,x}$, $\ell_{2,y}$, $\ell_{k+2,s}$이다. 따라서 진술의 쌍은 (i)의 평면에서 점의 이름을 $\Psi$의 역함수로 바꾼 것이고, 위수 $n$인 유한 아핀평면이다.

**(3)의 증명.** (i) $L \in \Pi_i$이면 $x \in L$인 것은 정확히 $[x]_i = L$일 때이다. 따라서 $L$의 $\Phi$에 의한 상은 $\ell_{i,L}$이다. 모든 직선은 평행류 정확히 하나에 속하므로 $\Phi$는 $\mathcal{L}$ 전체를 $\ell_{i,L}$($1 \le i \le n + 1$, $L \in \Pi_i$) 전체로 옮긴다.

(ii) $\alpha = (a_1, \dots, a_{n+1}) \in \mathcal{A}$를 지나는 $\Pi_i$의 직선은 $\ell_{i,a_i}$이다. 따라서 $\Phi(\alpha) = (\ell_{1,a_1}, \dots, \ell_{n+1,a_{n+1}})$이다. (2)의 (i)에 의해 $a$를 $\ell_{i,a}$로 보내는 함수 $X_i \to \Pi_i$는 전단사이므로 이것은 좌표마다 이름을 바꾼 것이다.

**(4)의 증명.** (i)과 (ii)가 같다는 것은 [[affine-and-projective-planes|아핀평면과 사영평면]]의 (4)의 (i)이다. (i)이면 (1)의 (i)에 의해 (iii)이고, (iii)이면 (2)의 (i)에 의해 (i)이다. (i)이면 (1)의 (ii)에 의해 (iv)이고, (iv)이면 (2)의 (ii)에 의해 (i)이다.

**(5)의 증명.** (i) 위수 $n$인 서로 직교하는 라틴 방진 $n - 1$개가 있으면 (4)에 의해 위수 $n$인 유한 사영평면이 있고, [[bruck-ryser-theorem|브루크–라이저 정리]]의 (1)에 의해 $n$이 두 제곱수의 합이 되어 모순이다.

(ii) 아핀평면과 사영평면의 (4)의 (iii)에 의해 이 위수의 유한 아핀평면은 없으므로 (4)에서 나온다. $n = 6$일 때는 다른 길도 있다. 서로 직교하는 라틴 방진 다섯 개가 있으면 그 가운데 둘은 직교하는데, [[no-orthogonal-latin-squares-of-order-six|서른여섯 장교 문제]]의 (2)에 의해 위수 $6$인 직교하는 라틴 방진 두 개는 없다. 이 길에서는 위수 $6$인 아핀평면과 사영평면이 없다는 것이 (4)의 결과로 나온다.

(iii) 앞부분은 [[existence-of-orthogonal-latin-squares|보스–슈리칸데–파커의 정리]]의 (1)이고, 뒷부분은 (ii)이다.
:::

## 예시와 반례

:::example[방진 하나와 점이 네 개인 평면]
$n = 2$이면 $n - 1 = 1$이므로 라틴 방진 하나로 충분합니다. $X = \{1, 2, 3, 4\}$의 평행류를 $\Pi_1 = \{\{1, 2\}, \{3, 4\}\}$, $\Pi_2 = \{\{1, 3\}, \{2, 4\}\}$, $\Pi_3 = \{\{1, 4\}, \{2, 3\}\}$으로 늘어놓읍시다. 첫 행과 첫 열은 점 $1$에서 만나고, 점 $1$을 지나는 $\Pi_3$의 직선은 $\{1, 4\}$입니다. 이렇게 네 칸을 채우면 다음 표를 얻습니다.

| | $\{1, 3\}$ | $\{2, 4\}$ |
|---|---|---|
| $\{1, 2\}$ | $\{1, 4\}$ | $\{2, 3\}$ |
| $\{3, 4\}$ | $\{2, 3\}$ | $\{1, 4\}$ |
:::

:::example[위수 3의 두 방진에서 평면으로]
$\mathbb{Z}_3$ 위의 $L_1(x, y) = x + y$와 $L_2(x, y) = 2x + y$는 직교합니다. 칸 $(x, y)$를 $xy$로 줄여 쓰면, $L_1$의 기호 $0$, $1$, $2$가 주는 직선은 $\{00, 12, 21\}$, $\{01, 10, 22\}$, $\{02, 11, 20\}$이고 $L_2$의 기호가 주는 직선은 $\{00, 11, 22\}$, $\{01, 12, 20\}$, $\{02, 10, 21\}$입니다. 여기에 행 세 개와 열 세 개를 더하면 직선이 $12$개인 위수 $3$의 아핀평면입니다.
:::

:::example[유한체의 방진이 주는 평면]
원소가 $q$개인 체 $F$에서 [[latin-squares-from-finite-fields|유한체에서 얻는 직교하는 라틴 방진]]은 $a \ne 0$마다 $L_a(x, y) = ax + y$입니다. $L_a(x, y) = s$인 칸 전체는 $y = -ax + s$, 곧 기울기 $-a$인 직선입니다. 행은 $x = c$ 꼴의 직선이고 열은 기울기 $0$인 직선입니다. 그러므로 (2)의 (ii)가 주는 것은 $F^2$의 보통 직선으로 된 아핀평면입니다.
:::

:::counterexample[방진이 모자라면 직선이 없는 두 점이 생긴다]
$\mathbb{Z}_3$ 위의 방진 $L_1(x, y) = x + y$ 하나만으로 행, 열, 같은 기호의 칸을 직선으로 삼으면 직선은 아홉 개입니다. 칸 $(0, 0)$과 $(1, 1)$은 행도 열도 다르고 기호도 $0$과 $2$로 다르므로, 두 칸을 함께 지나는 직선이 없습니다. 이것은 아핀평면이 아닙니다.
:::

:::counterexample[직교하는 두 방진만으로는 평면이 생기지 않는다]
위수 $14$에는 직교하는 두 방진이 있지만 위수 $14$인 아핀평면은 없습니다. 두 방진이 주는 평행류는 행과 열까지 네 개뿐이고, 평면에는 $15$개가 필요합니다. 위수 $3$에서는 $n - 1 = 2$이므로 직교하는 두 방진이 곧 평면을 줍니다.
:::

## 확인 질문

:::check[위수 $4$인 유한 아핀평면에서 (1)의 (ii)로 얻는 라틴 방진은 몇 개이고, 서로 다른 두 칸이 같은 행에도 같은 열에도 있지 않으면 두 칸의 기호가 같은 방진은 몇 개입니까?]
방진은 $3$개입니다. 두 칸은 서로 다른 두 점이므로 둘을 지나는 직선이 꼭 하나 있습니다. 행도 열도 다르므로 그 직선은 나머지 세 평행류 가운데 하나에 속합니다. 따라서 기호가 같은 방진은 꼭 $1$개입니다.
:::

:::check[행과 열로 삼을 평행류를 다른 두 개로 바꾸면 얻는 방진들이 여전히 서로 직교합니까?]
그렇습니다. (1)에서 평행류를 늘어놓는 순서는 마음대로이므로, 새로 고른 두 평행류를 $\Pi_1$, $\Pi_2$로 놓으면 됩니다. 표에 적히는 내용은 바뀌지만 서로 직교하는 라틴 방진 $n - 1$개라는 것은 바뀌지 않습니다.
:::
