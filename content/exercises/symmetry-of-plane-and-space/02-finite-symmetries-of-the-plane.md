---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[원점이 중심이 아닌 등변사다리꼴]
$X = \{(0, 0),\ (6, 0),\ (4, 2),\ (2, 2)\}$라 하자.

1. $\operatorname{mean}(X)$와 네 점 사이의 거리를 이용하여 $\operatorname{Fig}(X)$의 원소를 모두 구하라.
2. $h\operatorname{Fig}(X)h^{-1} = \{(A, 0) : A \in \mathrm{Dp}_1\}$인 $h \in \operatorname{E}(2)$를 하나 구하라.
:::

:::solution
**1.** $m = \operatorname{mean}(X) = \tfrac14(12, 4) = (3, 1)$이다. $f \in \operatorname{Fig}(X)$이면 [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (4)에 의해 $f(m) = m$이다. $m$과의 거리의 제곱은 $(0, 0)$과 $(6, 0)$에서 $9 + 1 = 10$이고 $(4, 2)$와 $(2, 2)$에서 $1 + 1 = 2$이다. 강체 운동은 거리를 보존하므로 $f$는 두 집합 $\{(0, 0), (6, 0)\}$과 $\{(4, 2), (2, 2)\}$를 각각 자기 자신으로 옮긴다.

세 점 $m$, $(0, 0)$, $(6, 0)$은 한 직선에 들지 않으므로 [[isometries-as-products-of-reflections|초평면에 대한 반사]]의 (3)에 의해 $f$는 이 세 점에서의 값으로 정해진다. $f(m) = m$이고 $f$는 $(0, 0)$과 $(6, 0)$을 그대로 두거나 맞바꾸므로 $f$는 많아야 둘이다. 그대로 두는 것은 항등함수이다. 맞바꾸는 것은 $x$를 $(6 - x_1,\ x_2)$로 보내는 강체 운동 $r$이다. $r$은 $(4, 2)$와 $(2, 2)$도 맞바꾸므로 정말로 $\operatorname{Fig}(X)$의 원소이다. 따라서 $\operatorname{Fig}(X) = \{(I, 0), r\}$이다.

**2.** $r$의 고정점 전체는 직선 $x_1 = 3$이다. 이 직선을 첫째 축으로 옮기는 강체 운동
$$
h(x) = (x_2,\ 3 - x_1)
$$
을 잡는다. 직교행렬 부분은 $x$를 $(x_2, -x_1)$로 보내는 행렬, 곧 $\operatorname{Rt}(-\pi/2)$이다. $y = h(x)$이면 $h(r(x)) = (x_2,\ 3 - (6 - x_1)) = (x_2,\ x_1 - 3) = (y_1, -y_2)$이므로 $hrh^{-1} = (M, 0)$이고, 여기서 $M = \operatorname{diag}(1, -1)$이다. $\mathrm{Dp}_1 = \{I, M\}$이므로([[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 정의) $h$가 구하는 것이다.
:::

:::exercise[정육각형의 꼭짓점 셋]
[[symmetries-of-regular-polygons|정다각형]]의 $\mathrm{Vp}_6 = \{v_0, \dots, v_5\}$에서 서로 다른 세 점을 골라 $X$라 하자. 고르는 방법은 $20$가지이다.

1. $v_j$와 $v_k$ 사이의 거리를 모두 구하라.
2. $\operatorname{Fig}(X)$의 원소가 $6$개, $2$개, $1$개인 $X$는 각각 몇 개인가?
:::

:::solution
**1.** $v_j$와 $v_k$는 단위벡터이고 $\langle v_j, v_k \rangle = \cos\tfrac{2\pi(j - k)}{6}$이므로 거리의 제곱은 $2 - 2\cos\tfrac{\pi(j - k)}{3}$이다. $j - k$를 $6$으로 나눈 나머지가 $1$이나 $5$이면 $1$, $2$나 $4$이면 $3$, $3$이면 $4$이다. 따라서 거리는 차례로 $1$, $\sqrt3$, $2$이다.

**2.** $\mathrm{Vp}_6$의 점들은 원 위에 차례로 놓여 있다. 고른 세 점의 번호 사이의 간격을 한 바퀴 돌며 적으면 합이 $6$인 자연수 셋이고, 순서를 무시하면 $\{2, 2, 2\}$, $\{1, 1, 4\}$, $\{1, 2, 3\}$ 가운데 하나이다. 세 점은 한 직선에 들지 않는다. 한 직선에 든 세 점 사이의 세 거리는 가장 큰 것이 나머지 둘의 합과 같은데, 1에 의해 세 거리는 아래와 같고 그렇지 않기 때문이다.

*간격이 $\{2, 2, 2\}$일 때.* $\{v_0, v_2, v_4\} = \mathrm{Vp}_3$과 $\{v_1, v_3, v_5\} = \operatorname{Rt}(\tfrac\pi3)\mathrm{Vp}_3$의 $2$개이다. 정다각형의 대칭변환군의 (3)에 의해 $\operatorname{Fig}(\mathrm{Vp}_3)$의 원소는 $6$개이고, [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (2)에 의해 둘째 것의 대칭변환군은 그 켤레이므로 역시 $6$개이다.

*간격이 $\{1, 1, 4\}$일 때.* $X = \{v_{k-1}, v_k, v_{k+1}\}$이고 가운데 점 $v_k$를 고르는 방법이 $6$가지이므로 $6$개이다. 세 거리는 $1$, $1$, $\sqrt3$이다. $f \in \operatorname{Fig}(X)$이면 $v_k$는 나머지 두 점과의 거리가 모두 $1$인 하나뿐인 점이므로 $f(v_k) = v_k$이고, $f$는 나머지 두 점을 그대로 두거나 맞바꾼다. $f$는 한 직선에 들지 않는 세 점에서의 값으로 정해지므로 많아야 둘이다. $\operatorname{Rf}(\tfrac{2\pi \cdot 2k}{6})$은 $v_j$를 $v_{2k-j}$로 보내므로(정다각형의 대칭변환군의 (2)) $v_k$를 고정하고 두 점을 맞바꾼다. 따라서 $\operatorname{Fig}(X)$의 원소는 $2$개이다.

*간격이 $\{1, 2, 3\}$일 때.* 전체 $20$개에서 앞의 $2 + 6$개를 뺀 $12$개이다. 세 거리는 $1$, $\sqrt3$, $2$로 서로 다르므로 [[plane-point-group-examples|평면 도형의 예]]의 (4)에 의해 $\operatorname{Fig}(X)$의 원소는 항등함수뿐이다.

따라서 원소가 $6$개인 것이 $2$개, $2$개인 것이 $6$개, $1$개인 것이 $12$개이다.
:::

:::exercise[두 도형을 합했을 때의 대칭]
$X$, $Y \subseteq \mathbb{R}^2$라 하자.

1. $\operatorname{Fig}(X) \cap \operatorname{Fig}(Y) \subseteq \operatorname{Fig}(X \cup Y)$임을 보이고, 같지 않은 예를 하나 들어라.
2. $0 < r < s$이고, $X$와 $Y$는 공집합이 아닌 유한집합이며 평균이 모두 $0$이고, $X$의 점의 노름은 모두 $r$, $Y$의 점의 노름은 모두 $s$라 하자. 이때 $\operatorname{Fig}(X \cup Y) = \operatorname{Fig}(X) \cap \operatorname{Fig}(Y)$임을 보여라.
3. $m$, $n \ge 3$이 자연수이고 $d = \gcd(m, n)$이며 $Y = \{2v : v \in \mathrm{Vp}_n\}$이라 하자. $\operatorname{Fig}(\mathrm{Vp}_m \cup Y) = \{(A, 0) : A \in \mathrm{Dp}_d\}$임을 보여라.
:::

:::solution
**1.** $f(X) = X$이고 $f(Y) = Y$이면 $f(X \cup Y) = f(X) \cup f(Y) = X \cup Y$이다.

$X = \{e_1, -e_1\}$, $Y = \{e_2, -e_2\}$라 하자. $f = (\operatorname{Rt}(\pi/2), 0)$은 $e_1$을 $e_2$로, $e_2$를 $-e_1$로 보내므로 $X \cup Y$를 자기 자신으로 옮기지만 $f(X) = Y \ne X$이다. 따라서 $f$는 $\operatorname{Fig}(X \cup Y)$의 원소이고 $\operatorname{Fig}(X)$의 원소가 아니다.

**2.** 1에 의해 $\operatorname{Fig}(X \cup Y) \subseteq \operatorname{Fig}(X) \cap \operatorname{Fig}(Y)$만 보이면 된다. $r \ne s$이므로 $X \cap Y = \emptyset$이고, $X$와 $Y$의 점의 합이 모두 $0$이므로 $\operatorname{mean}(X \cup Y) = 0$이다. $f \in \operatorname{Fig}(X \cup Y)$이면 [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (4)에 의해 $f = (A, 0)$이고, $A$는 노름을 바꾸지 않는다. $X$는 $X \cup Y$에서 노름이 $r$인 점 전체이므로 $f(X) \subseteq X$이고, 같은 항목의 (1)에 의해 $f \in \operatorname{Fig}(X)$이다. $Y$는 $X \cup Y$에서 노름이 $s$인 점 전체이므로 같은 까닭으로 $f \in \operatorname{Fig}(Y)$이다.

**3.** [[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 (1)에 의해 $\mathrm{Vp}_m$과 $\mathrm{Vp}_n$의 평균은 $0$이고, 따라서 $Y$의 평균도 $0$이다. $\mathrm{Vp}_m$의 점의 노름은 $1$, $Y$의 점의 노름은 $2$이다. 같은 항목의 (3)과 도형의 대칭변환군의 (7)에 의해 $\operatorname{Fig}(\mathrm{Vp}_m)$과 $\operatorname{Fig}(Y)$는 각각 $\mathrm{Dp}_m$과 $\mathrm{Dp}_n$의 행렬 $A$에 대한 $(A, 0)$ 전체이다. 2에 의해 $\mathrm{Dp}_m \cap \mathrm{Dp}_n = \mathrm{Dp}_d$를 보이면 된다.

$G = \mathrm{Dp}_m \cap \mathrm{Dp}_n$은 $\operatorname{O}(2)$의 유한한 부분군이다. [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (1)에 의해 $G \cap \operatorname{SO}(2) = \mathrm{Cp}_m \cap \mathrm{Cp}_n$이고, 이것은 $\operatorname{SO}(2)$의 유한한 부분군이므로 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에 의해 어떤 자연수 $c$에 대한 $\mathrm{Cp}_c$이다. 같은 항목의 (3)에 의해 $c \mid m$이고 $c \mid n$이므로 $c$는 공약수이고 $c \le d$이다. 또 $d \mid m$이고 $d \mid n$이므로 $\mathrm{Cp}_d \subseteq \mathrm{Cp}_m \cap \mathrm{Cp}_n = \mathrm{Cp}_c$이고 $d \le c$이다. 따라서 $c = d$이다.

$\operatorname{Rf}(0)$은 $\mathrm{Dp}_m$에도 $\mathrm{Dp}_n$에도 들므로 $G$의 원소이고, $G$는 $\mathrm{Cp}_d$가 아니다. O(2)와 E(2)의 유한 부분군의 (2)의 (ii)에서 $\varphi = 0$으로 잡으면 $G = \mathrm{Dp}_d$이다. 예를 들어 $m$과 $n$이 서로소이면 거울 하나만 남는다.
:::

:::exercise[대칭의 개수와 점의 개수]
$n$은 자연수이고 $K$는 $\mathrm{Cp}_n$이거나 $\mathrm{Dp}_n$이라 하자. $K$는 $\mathbb{R}^2$에 $A \cdot x = Ax$로 작용한다.

1. $x \ne 0$이면 $x$의 궤도의 원소는 $n$개이거나 $2n$개임을 보여라. $2n$개인 것은 언제인가?
2. $X \subseteq \mathbb{R}^2$이 공집합이 아닌 유한집합이고 $\operatorname{Fig}(X)$가 유한군이며, 그 가운데 고유 강체 운동이 $n$개라 하자. $|X|$나 $|X| - 1$ 가운데 적어도 하나는 $n$의 배수임을 보여라.
3. 점이 $10$개인 $X$에서 2의 $n$이 $4$일 수 있는가? $9$일 수 있는가?
:::

:::solution
**1.** $x$의 안정자를 $K_x$라 하자. [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)에 의해 $x \ne 0$을 고정하는 회전행렬은 $I$뿐이다. $\operatorname{Rf}(\varphi)$와 $\operatorname{Rf}(\psi)$가 모두 $x$를 고정하면 $\operatorname{Rf}(\varphi)\operatorname{Rf}(\psi) = \operatorname{Rt}(\varphi - \psi)$도 $x$를 고정하므로 $I$이고, $\operatorname{Rf}(\varphi) = \operatorname{Rf}(\psi)^{-1} = \operatorname{Rf}(\psi)$이다. 곧 $K_x$에는 반사행렬이 많아야 하나 있고, $|K_x|$는 $1$이거나 $2$이다.

[[orbit-stabilizer-theorem|궤도-안정자 정리]]의 (3)에 의해 궤도의 원소는 $|K| / |K_x|$개이다. $K = \mathrm{Cp}_n$이면 반사행렬이 없으므로 $|K_x| = 1$이고 궤도의 원소는 $n$개이다. $K = \mathrm{Dp}_n$이면 $|K| = 2n$이므로, $x$를 고정하는 반사행렬이 $\mathrm{Dp}_n$에 있으면 $n$개이고 없으면 $2n$개이다. 곧 $2n$개인 것은 정확히 $K = \mathrm{Dp}_n$이고 $x$가 $\mathrm{Dp}_n$의 어느 거울 위에도 있지 않을 때이다.

**2.** [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (4)에 의해 $h\operatorname{Fig}(X)h^{-1} = \{(A, 0) : A \in K\}$인 $h \in \operatorname{E}(2)$가 있고, 여기서 $K$는 $\mathrm{Cp}_n$이거나 $\mathrm{Dp}_n$이다(켤레는 직교행렬 부분의 행렬식을 바꾸지 않으므로 $K$의 회전행렬도 $n$개이다). [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (2)에 의해 이 군은 $\operatorname{Fig}(h(X))$이다. 따라서 $h(X)$는 $K$의 작용에 대하여 불변이고, $h(X)$는 $K$의 궤도 몇 개로 나뉜다([[orbit-of-an-action|궤도]]의 (2)와 (4)). $0$의 궤도는 $\{0\}$이고, 나머지 궤도의 원소의 개수는 1에 의해 $n$의 배수이다. 그러므로 $|X| = |h(X)|$는 $0 \notin h(X)$이면 $n$의 배수이고, $0 \in h(X)$이면 $n$의 배수에 $1$을 더한 것이다.

**3.** $10$도 $9$도 $4$의 배수가 아니므로 $n = 4$일 수 없다.

$n = 9$일 수 있다. $X = \mathrm{Vp}_9 \cup \{0\}$으로 두면 점은 $10$개이고 평균은 $0$이다. $f \in \operatorname{Fig}(X)$이면 도형의 대칭변환군의 (4)에 의해 $f(0) = 0$이므로 $f(\mathrm{Vp}_9) = \mathrm{Vp}_9$이다. 거꾸로 $\mathrm{Vp}_9$의 대칭변환은 모두 $0$을 고정하므로 $X$의 대칭변환이다. 따라서 $\operatorname{Fig}(X) = \operatorname{Fig}(\mathrm{Vp}_9)$이고, [[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 (3)에 의해 고유 강체 운동은 $9$개이다.
:::

:::exercise[이면체 대칭군의 부분군 모두]
$n$은 자연수이다.

1. $m$이 $n$의 양의 약수이고 $j$가 정수일 때
   $$
   \begin{aligned}
   G_{m,j} = \{&\operatorname{Rt}(\tfrac{2\pi k}{m}) : k \in \mathbb{Z}\} \\
   &\cup \{\operatorname{Rf}(\tfrac{2\pi j}{n} + \tfrac{2\pi k}{m}) : \\
   &\qquad k \in \mathbb{Z}\}
   \end{aligned}
   $$
   은 $\mathrm{Dp}_n$의 부분군임을 보여라.
2. $\mathrm{Dp}_n$의 부분군은 $n$의 양의 약수 $m$에 대한 $\mathrm{Cp}_m$과 $G_{m,j}$가 전부임을 보여라.
3. $m$을 정했을 때 $G_{m,j}$ 꼴의 서로 다른 부분군은 정확히 $n/m$개임을 보여라.
4. $\mathrm{Dp}_6$의 부분군은 모두 몇 개인가?
:::

:::solution
"표준형 정리"는 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]을, "곱셈표"는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (2)를 가리킨다.

**1.** $R = \operatorname{Rt}(\tfrac{\pi j}{n})$이라 하자. 곱셈표에 의해 $R\operatorname{Rt}(\theta)R^{-1} = \operatorname{Rt}(\theta)$이고 $R\operatorname{Rf}(\varphi)R^{-1} = \operatorname{Rf}(\varphi + \tfrac{2\pi j}{n})$이므로 $G_{m,j} = R\,\mathrm{Dp}_m R^{-1}$이다. 부분군의 켤레이므로 $G_{m,j}$는 $\operatorname{O}(2)$의 부분군이다. $n = mq$로 쓰면 $\tfrac{2\pi k}{m} = \tfrac{2\pi kq}{n}$이고 $\tfrac{2\pi j}{n} + \tfrac{2\pi k}{m} = \tfrac{2\pi(j + kq)}{n}$이므로 $G_{m,j} \subseteq \mathrm{Dp}_n$이다.

**2.** $G$가 $\mathrm{Dp}_n$의 부분군이라 하고 $m = |G \cap \operatorname{SO}(2)|$라 하자. $G \cap \operatorname{SO}(2)$는 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에 의해 $\mathrm{Cp}_m$이고, $\mathrm{Dp}_n \cap \operatorname{SO}(2) = \mathrm{Cp}_n$(표준형 정리의 (1))에 포함되므로 같은 항목의 (3)에 의해 $m \mid n$이다. $G \subseteq \operatorname{SO}(2)$이면 $G = \mathrm{Cp}_m$이다. 아니면 $G$는 행렬식이 $-1$인 $\mathrm{Dp}_n$의 원소를 가지고, 그것은 어떤 정수 $j$에 대한 $\operatorname{Rf}(\tfrac{2\pi j}{n})$이다. 표준형 정리의 (2)의 (ii)에서 $\varphi = \tfrac{2\pi j}{n}$으로 잡으면 $G = G_{m,j}$이다. 거꾸로 $m \mid n$이면 $\mathrm{Cp}_m \subseteq \mathrm{Cp}_n \subseteq \mathrm{Dp}_n$이고, $G_{m,j}$는 1에 의해 $\mathrm{Dp}_n$의 부분군이다.

**3.** $n = mq$라 하자. $G_{m,i} = G_{m,j}$인 것은 정확히 $\operatorname{Rf}(\tfrac{2\pi i}{n}) \in G_{m,j}$일 때이다. 한쪽은 분명하고, 거꾸로 이 행렬이 $G_{m,j}$의 원소이면 표준형 정리의 (2)의 (ii)에서 $\varphi$로 $\tfrac{2\pi i}{n}$을 써도 되기 때문이다. 이 조건은 어떤 정수 $k$에서
$$
\frac{2\pi i}{n} - \frac{2\pi j}{n} - \frac{2\pi k}{m} = \frac{2\pi(i - j - kq)}{n}
$$
가 $2\pi$의 정수배라는 것이고(행렬로 적은 평면의 강체 운동의 (1)), 곧 $i - j - kq$가 $n = mq$의 배수인 정수 $k$가 있다는 것이다. 이것은 $q \mid i - j$와 같다. $q \mid i - j$이면 $k = (i - j)/q$로 두면 되고, 거꾸로 $i - j - kq$가 $mq$의 배수이면 $i - j$는 $q$의 배수이다. 따라서 서로 다른 $G_{m,j}$는 $j = 0, 1, \dots, q - 1$에 대한 $q = n/m$개이다.

**4.** $6$의 양의 약수는 $1$, $2$, $3$, $6$이다. $\mathrm{Cp}_m$이 $4$개이고, $G_{m,j}$는 $m = 1, 2, 3, 6$일 때 차례로 $6$, $3$, $2$, $1$개이다. $G_{m,j}$에는 반사행렬이 있으므로 $\mathrm{Cp}_m$과 겹치지 않고, $m$이 다르면 원소의 개수 $2m$이 다르다. 모두 $4 + 12 = 16$개이다.
:::

:::exercise[모든 원소의 위수가 유한한 무한 회전군]
$\operatorname{SO}(2)$의 부분집합 $G$를
$$
G = \{\operatorname{Rt}(2\pi k / 2^s) : k, s \in \mathbb{Z},\ s \ge 0\}
$$
으로 정한다. $G$는 $\mathrm{Cp}_1$, $\mathrm{Cp}_2$, $\mathrm{Cp}_4$, $\mathrm{Cp}_8$, …의 합집합이다.

1. $G$는 $\operatorname{SO}(2)$의 무한한 부분군이고, 모든 원소의 위수가 유한하며, 순환군이 아님을 보여라.
2. $H$가 $G$의 부분군이고 $H \ne G$이면 $H = \mathrm{Cp}_{2^s}$인 $0$ 이상의 정수 $s$가 있음을 보여라.
3. [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에서 유한하다는 조건을 빼고 "$\operatorname{SO}(2)$의 부분군은 $\operatorname{SO}(2)$이거나 어떤 $\mathrm{Cp}_n$이다"라고 하면 참인가?
:::

:::solution
"회전군 항목의 (…)"는 평면의 유한 회전군의 번호이다.

**1.** $s \le t$이면 $2^s \mid 2^t$이므로 회전군 항목의 (3)에 의해 $\mathrm{Cp}_{2^s} \subseteq \mathrm{Cp}_{2^t}$이다. $A$, $B \in G$이면 $A$와 $B$를 모두 품는 $\mathrm{Cp}_{2^t}$가 있고, 이것은 군이므로 $AB$와 $A^{-1}$도 그 원소이다. $I \in \mathrm{Cp}_1$이므로 $G$는 부분군이다. $G$는 모든 $s \ge 0$에 대하여 원소가 $2^s$개인 집합을 품으므로 유한집합이 아니다. $G$의 원소는 어떤 유한군 $\mathrm{Cp}_{2^s}$의 원소이므로 위수가 유한하다([[order-of-an-element|원소의 위수]]의 (6)과 (9)).

$A \in G$이면 $A \in \mathrm{Cp}_{2^s}$인 $s$가 있고, $A$가 생성하는 순환 부분군은 $\mathrm{Cp}_{2^s}$에 포함되므로 유한하다. 따라서 $G$는 한 원소로 생성되지 않는다.

**2.** 먼저 $A \in G$의 위수가 $r$이면 $A$가 생성하는 부분군은 원소가 $r$개인 $\operatorname{SO}(2)$의 부분군이므로 회전군 항목의 (2)에 의해 $\mathrm{Cp}_r$이다. $A \in \mathrm{Cp}_{2^t}$이면 $\mathrm{Cp}_r \subseteq \mathrm{Cp}_{2^t}$이므로 $r \mid 2^t$이고, $r$은 $2$의 거듭제곱이다.

$H$의 원소의 위수 전체의 집합이 위로 유계가 아니라고 하자. 그러면 어떤 $t \ge 0$에 대해서도 위수가 $2^s$이고 $s \ge t$인 $A \in H$가 있고, $\mathrm{Cp}_{2^t} \subseteq \mathrm{Cp}_{2^s} \subseteq H$이다. 모든 $t$에서 $\mathrm{Cp}_{2^t} \subseteq H$이므로 $H = G$이다.

따라서 $H \ne G$이면 $H$의 원소의 위수 가운데 가장 큰 것 $2^s$가 있다. 위수가 $2^s$인 원소가 생성하는 부분군이 $\mathrm{Cp}_{2^s}$이므로 $\mathrm{Cp}_{2^s} \subseteq H$이다. 거꾸로 $A \in H$이면 $A$의 위수는 $r \le s$인 어떤 $r \ge 0$에 대한 $2^r$이고, $A \in \mathrm{Cp}_{2^r} \subseteq \mathrm{Cp}_{2^s}$이다. 그러므로 $H = \mathrm{Cp}_{2^s}$이다.

**3.** 거짓이다. $G$는 무한하므로 어떤 $\mathrm{Cp}_n$도 아니다. $\operatorname{Rt}(2\pi/3)$의 위수는 회전군 항목의 (1)에 의해 $3$이고, 2의 첫머리에서 보았듯이 $G$의 원소의 위수는 모두 $2$의 거듭제곱이다. 따라서 $\operatorname{Rt}(2\pi/3) \notin G$이고 $G \ne \operatorname{SO}(2)$이다.
:::
