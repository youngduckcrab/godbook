---
written_by: Claude
status: reviewed
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, p.12 — 문제 '𝔏(E₈)과 𝔏(D₈)의 채우기 밀도'와 같은 발상(D₈의 깊은 구멍에 같은 격자를 하나 더 놓으면 채우기 밀도가 두 배가 된다)"
added: 2026-12-29
---

:::exercise[길이 12의 이진 부호]
$\mathbb{Z}_2^{12}$의 원소를 $0$과 $1$을 이어 적어 나타내자. 다음 세 단어가 생성하는 이진 선형 부호를 $C$라 하자.
$$
\begin{aligned}
v_1 &= 1111\,1111\,0000, \\
v_2 &= 0000\,1111\,1111, \\
v_3 &= 1100\,1100\,0000
\end{aligned}
$$

1. $C$가 이중 짝수 부호임을 보이고, 부호어를 모두 구하라.
2. $\mathfrak{L}_C$의 여부피와, $\lVert y \rVert^2 = 2$인 $y \in \mathfrak{L}_C$의 개수를 구하라.
3. $\mathfrak{L}_C \subseteq (\mathfrak{L}_C)^{*}$임을 보이고, 지표 $[(\mathfrak{L}_C)^{*} : \mathfrak{L}_C]$를 구하라.
:::

:::solution
**1.** 세 단어의 해밍 무게는 $8$, $8$, $4$이다. 두 단어가 함께 $1$인 자리는 $v_1$과 $v_2$에서 $4$개, $v_1$과 $v_3$에서 $4$개, $v_2$와 $v_3$에서 $2$개이므로 [[doubly-even-self-dual-codes|이중 짝수 부호]]의 (1)에 의해 서로 다른 두 단어의 $v_i \cdot v_j$는 $[0]$이다. 무게가 짝수이므로 $v_i \cdot v_i = [0]$이기도 하다. 이중 짝수 부호의 (3)에 의해 $C$는 이중 짝수 부호이다.

부호어는 세 단어의 합이다. $v_1$, $v_2$, $v_3$과 $0$ 말고는
$$
\begin{aligned}
v_1 + v_2 &= 1111\,0000\,1111, \\
v_1 + v_3 &= 0011\,0011\,0000, \\
v_2 + v_3 &= 1100\,0011\,1111, \\
v_1 + v_2 + v_3 &= 0011\,1100\,1111
\end{aligned}
$$
이다. 이 여덟 단어는 서로 다르다. 해밍 무게는 $0$이 하나, $4$가 둘($v_3$, $v_1 + v_3$), $8$이 다섯이다.

**2.** 부호어가 $8 = 2^3$개이므로 $C$의 차원은 $3$이다. [[construction-a|구성 A]]의 (1)에 의해 여부피는 $\dfrac{(\sqrt{2})^{12}}{2^3} = \dfrac{64}{8} = 8$이다. 해밍 무게가 $4$인 부호어는 $A_4 = 2$개이므로 구성 A의 (5)의 (iii)에 의해 개수는 $2 \cdot 12 + 16 \cdot 2 = 56$이다.

**3.** 구성 A의 (4)에 의해 $\mathfrak{L}_C$는 짝수 격자이고, [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (1)의 (ii)에 의해 정수 격자이다. 같은 항목의 (2)의 (i)에 의해 $\mathfrak{L}_C \subseteq (\mathfrak{L}_C)^{*}$이고 지표는 $\operatorname{covol}(\mathfrak{L}_C)^2 = 64$이다.
:::

:::exercise[𝔏(E₈)과 𝔏(D₈)의 채우기 밀도]
$\gamma(\mathfrak{L})$은 에르미트 불변량, $\delta(\mathfrak{L})$은 채우기 밀도, $\gamma_8$은 $8$차원의 에르미트 상수이다.

1. $\gamma(\mathfrak{L}(\mathrm{E}_8)) = 2$임을 보이고, 따라서 $\gamma_8 \ge 2$임을 보여라.
2. $\delta(\mathfrak{L}(\mathrm{E}_8)) = \dfrac{\pi^4}{384}$임을 보여라.
3. $\gamma(\mathfrak{L}(\mathrm{D}_8))$과 $\delta(\mathfrak{L}(\mathrm{D}_8))$을 구하고 1, 2의 값과 견주어라. 밀도의 비가 왜 그 값인지 여부피로 설명하라.
4. 확장 해밍 부호 $\mathcal{H}_8$에서 구성 A로 만든 격자의 에르미트 불변량을, 등거리 동치를 쓰지 않고 부호의 해밍 무게에서 구하라.
:::

:::solution
**1.** [[e8-lattice|격자 𝔏(E₈)]]의 (1)에 의해 여부피는 $1$이고, (2)에 의해 $0$이 아닌 원소의 노름의 제곱의 최솟값은 $2$이다. [[successive-minima|연속 최소]]의 (6)의 (i)에 의해 $\lambda_1(\mathfrak{L}(\mathrm{E}_8))^2 = 2$이므로, [[hermite-constant|에르미트 상수]]의 정의에 의해
$$
\gamma(\mathfrak{L}(\mathrm{E}_8)) = \frac{2}{1^{2/8}} = 2
$$
이다. $\gamma_8$은 $\mathbb{R}^8$의 격자 전체에 걸친 상한이므로 $\gamma_8 \ge 2$이다.

**2.** [[lattice-packing-density|격자 채우기와 채우기 밀도]]의 (3)에 의해
$$
\begin{aligned}
\delta(\mathfrak{L}(\mathrm{E}_8)) &= \kappa_8\Bigl(\frac{2}{4}\Bigr)^{4} \\
&= \frac{\kappa_8}{16}
\end{aligned}
$$
이다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (3)에 $m = 4$를 넣으면 $\kappa_8 = \dfrac{\pi^4}{4!} = \dfrac{\pi^4}{24}$이므로 $\delta(\mathfrak{L}(\mathrm{E}_8)) = \dfrac{\pi^4}{384}$이다. 약 $0.2537$이다.

**3.** [[reduction-examples|격자와 이차형식을 축소하는 예]]의 (4)에 의해 $\gamma(\mathfrak{L}(\mathrm{D}_8)) = 2^{1 - 2/8} = 2^{3/4}$이고, 이것은 $2$보다 작다. 격자 채우기와 채우기 밀도의 (3)에 의해
$$
\begin{aligned}
\delta(\mathfrak{L}(\mathrm{D}_8)) &= \kappa_8\Bigl(\frac{2^{3/4}}{4}\Bigr)^{4} \\
&= \frac{8\kappa_8}{256} = \frac{\pi^4}{768}
\end{aligned}
$$
이다. 따라서 $\delta(\mathfrak{L}(\mathrm{E}_8)) = 2\,\delta(\mathfrak{L}(\mathrm{D}_8))$이다.

[[root-lattices-a-and-d|근 격자]]의 (3)에 의해 $\mathfrak{L}(\mathrm{D}_8)$에서도 $\lambda_1^2 = 2$이므로 두 격자에 놓이는 공의 반지름은 같다. 밀도는 공 하나의 부피를 여부피로 나눈 것이고, 여부피는 근 격자의 (2)에 의해 $\mathfrak{L}(\mathrm{D}_8)$에서 $2$, $\mathfrak{L}(\mathrm{E}_8)$에서 $1$이다. 격자 𝔏(E₈)의 (1)의 말로 하면, 지표가 $2$인 부분격자를 $\mathfrak{L}(\mathrm{E}_8)$로 늘려 점을 두 배로 빽빽하게 놓았는데도 가장 짧은 거리가 줄지 않았다.

**4.** [[doubly-even-self-dual-codes|이중 짝수 부호]]의 (5)에 의해 $\mathcal{H}_8$의 차원은 $4$이고, $0$이 아닌 부호어의 해밍 무게는 $4$이거나 $8$이다. 선형 부호의 두 부호어의 거리는 그 차의 해밍 무게이므로 최소 거리는 $4$이다. [[construction-a|구성 A]]의 (1)에 의해 여부피는 $\dfrac{(\sqrt{2})^8}{2^4} = 1$이고, (5)의 (ii)에 의해 노름의 제곱의 최솟값은 $2$와 $\dfrac{4}{2}$ 가운데 크지 않은 것, 곧 $2$이다. 따라서 에르미트 불변량은 $2$이고 1의 값과 같다.
:::

:::exercise[두 배가 아닌 원소]
자연수 $m$에 대하여, $\lVert x \rVert^2 = 2m$이고 $x = 2y$인 $y \in \mathfrak{L}(\mathrm{E}_8)$이 없는 $x \in \mathfrak{L}(\mathrm{E}_8)$의 개수를 $r(m)$이라 하자.

1. $m$이 $4$의 배수가 아니면 $r(m) = 240\,\sigma_3(m)$이고, $4$의 배수이면 $r(m) = 240\bigl(\sigma_3(m) - \sigma_3(m/4)\bigr)$임을 보여라.
2. $m = 2^k l$이고 $k$는 자연수, $l$은 홀수인 자연수이면
   $$
   r(m) = 2160 \cdot 8^{k-1}\,\sigma_3(l)
   $$
   임을 보여라.
3. $r(4)$와 $r(6)$을 구하라.
:::

:::solution
**1.** $x = 2y$이면 $\lVert x \rVert^2 = 4\lVert y \rVert^2$이다. [[e8-lattice|격자 𝔏(E₈)]]의 (1)에 의해 $\lVert y \rVert^2$은 짝수이므로 $\lVert x \rVert^2 = 2m$이면 $m$은 $4$의 배수이다. 그래서 $m$이 $4$의 배수가 아니면 $\lVert x \rVert^2 = 2m$인 모든 $x$를 세면 되고, [[theta-series-of-e8|𝔏(E₈)의 세타 급수]]의 (3)에 의해 $240\,\sigma_3(m)$개이다.

$m$이 $4$의 배수이면 $y$에 $2y$를 대응시키는 것은 $\lVert y \rVert^2 = m/2 = 2 \cdot \frac{m}{4}$인 $y$ 전체에서, $\lVert x \rVert^2 = 2m$이고 $2y$의 꼴인 $x$ 전체로 가는 전단사이다. 그 개수는 같은 (3)에 의해 $240\,\sigma_3(m/4)$이다. 전체에서 빼면 진술의 식이다.

**2.** [[divisor-power-sums|약수의 거듭제곱의 합]]의 (3)에 의해 $\sigma_3$은 곱셈적이므로 $\sigma_3(2^j l) = \sigma_3(2^j)\,\sigma_3(l)$이다. $k = 1$이면 $m$은 $4$의 배수가 아니고 $\sigma_3(2) = 1 + 8 = 9$이므로 $r(m) = 240 \cdot 9\,\sigma_3(l) = 2160\,\sigma_3(l)$이다.

$k \ge 2$이면 $m/4 = 2^{k-2}l$이다. 같은 (3)에 의해 $\sigma_3(2^k)$은 $1, 8, \dots, 8^k$의 합이고 $\sigma_3(2^{k-2})$은 $1, 8, \dots, 8^{k-2}$의 합이므로
$$
\begin{aligned}
&\sigma_3(2^k) - \sigma_3(2^{k-2}) \\
&\quad = 8^{k-1} + 8^k = 9 \cdot 8^{k-1}
\end{aligned}
$$
이다. 여기에 $240\,\sigma_3(l)$을 곱하면 $2160 \cdot 8^{k-1}\sigma_3(l)$이다.

**3.** $4 = 2^2 \cdot 1$이므로 $r(4) = 2160 \cdot 8 = 17280$이다. $6 = 2 \cdot 3$이고 $\sigma_3(3) = 28$이므로 $r(6) = 2160 \cdot 28 = 60480$이다.
:::

:::exercise[노름의 제곱이 짝수인 원소]
$\mathfrak{L}$은 $\mathbb{R}^n$의 유니모듈러 격자이고 짝수 격자가 아니라고 하자. $\mathfrak{L}_0 = \{x \in \mathfrak{L} : \lVert x \rVert^2 \text{은 짝수}\}$로 둔다.

1. $\mathfrak{L}_0$은 여부피가 $2$인 $\mathbb{R}^n$의 짝수 격자임을 보여라.
2. 다음을 만족하는 $c \in \mathfrak{L}$이 있음을 보여라. 모든 $x \in \mathfrak{L}$에서 $\langle x, c \rangle$와 $\lVert x \rVert^2$은 둘 다 짝수이거나 둘 다 홀수이다.
3. $\mathfrak{L} = \mathbb{Z}^n$이면 그런 $c$는 정확히 성분이 모두 홀수인 정수점임을 보여라.
:::

:::solution
**1.** $\mathfrak{L}$은 정수 격자이므로 $x, y \in \mathfrak{L}$이면
$$
\begin{aligned}
\lVert x + y \rVert^2 &= \lVert x \rVert^2 + \lVert y \rVert^2 \\
&\quad + 2\langle x, y \rangle
\end{aligned}
$$
의 마지막 항은 짝수이다. 따라서 $x$에 $\lVert x \rVert^2$의 법 $2$의 동치류를 대응시키는 함수 $\mathfrak{L} \to \mathbb{Z}_2$는 덧셈군의 준동형사상이고, $\mathfrak{L}_0$은 그 핵이다. $\mathfrak{L}$이 짝수 격자가 아니므로 이 함수는 전사이고 $[\mathfrak{L} : \mathfrak{L}_0] = 2$이다. [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 $\mathfrak{L}_0$은 격자이고 여부피는 $2 \cdot 1 = 2$이다. 짝수 격자라는 것은 $\mathfrak{L}_0$의 정의이다.

**2.** [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (2)의 (ii)에 의해 $\mathfrak{L}^{*} = \mathfrak{L}$이다. $\mathfrak{L}_0 \subseteq \mathfrak{L}$이므로 [[dual-lattice|쌍대 격자]]의 (5)에 의해 $\mathfrak{L} = \mathfrak{L}^{*} \subseteq \mathfrak{L}_0^{*}$이고 그 지표는 $2$이다. $\mathfrak{L}$에 들지 않는 $u \in \mathfrak{L}_0^{*}$를 하나 잡고 $c = 2u$로 두자. 지표가 $2$이므로 $c \in \mathfrak{L}$이다.

$H = \{x \in \mathfrak{L} : \langle x, c \rangle \text{는 짝수}\}$로 두자. $c \in \mathfrak{L}$이므로 $\langle x, c \rangle$는 정수이고 $H$는 $\mathfrak{L}$의 부분군이다. $x \in \mathfrak{L}_0$이면 $\langle x, c \rangle = 2\langle x, u \rangle$이고 $\langle x, u \rangle$는 정수이므로 $\mathfrak{L}_0 \subseteq H$이다. $H = \mathfrak{L}$이면 모든 $x \in \mathfrak{L}$에서 $\langle x, u \rangle$가 정수이므로 $u \in \mathfrak{L}^{*} = \mathfrak{L}$이 되어 $u$를 고른 것에 어긋난다. $\mathfrak{L}_0$의 지표가 $2$이므로 $\mathfrak{L}_0 \subseteq H \ne \mathfrak{L}$에서 $H = \mathfrak{L}_0$이다. 이것이 보이려는 말이다.

**3.** $c \in \mathbb{Z}^n$이 2의 성질을 가지면 $x = e_i$에서 $\lVert e_i \rVert^2 = 1$이 홀수이므로 $\langle e_i, c \rangle = c_i$는 홀수이다. 거꾸로 $c$의 성분이 모두 홀수이면, $x_i$와 $x_i^2$과 $c_ix_i$는 모두 짝수이거나 모두 홀수이므로 $\langle x, c \rangle - \lVert x \rVert^2$은 짝수의 합이고 짝수이다.
:::

:::exercise[길이 16의 두 부호]
$i \in \{1, \dots, 8\}$에 대하여 $2i - 1$과 $2i$를 $i$번째 쌍이라 하자. 두 자리의 값이 쌍마다 같고, 값이 $[1]$인 쌍의 개수가 짝수인 $x \in \mathbb{Z}_2^{16}$ 전체의 집합을 $D$라 하고, $t = 1010\cdots10$을 홀수 번째 좌표만 $[1]$인 단어라 하자. $C = D \cup (t + D)$로 둔다. 또 $C'$을 $\mathcal{H}_8$의 두 부호어 $x$, $y$를 이어 적은 $(x \mid y)$ 전체의 집합이라 하자.

1. $C$와 $C'$은 모두 이중 짝수인 자기 쌍대 부호임을 보여라.
2. $C$와 $C'$에서 해밍 무게가 $0$, $4$, $8$, $12$, $16$인 부호어의 개수를 각각 구하라.
3. 좌표의 순서를 바꾸어 $C$를 $C'$으로 옮길 수 없음을 보여라.
:::

:::solution
**1.** $D$의 두 원소의 합에서도 쌍마다 두 값이 같다. 값이 $[1]$인 쌍의 개수는 [[doubly-even-self-dual-codes|이중 짝수 부호]]의 (1)을 길이 $8$에 쓰면 두 짝수의 합에서 짝수를 뺀 것이므로 짝수이다. 따라서 $D$는 덧셈에 대해 닫혀 있다. $t + t = 0$이므로 $C$도 그렇고, [[linear-code|선형 부호]]의 (5)에 의해 $C$는 이진 선형 부호이다.

$D$의 원소는 $\{1, \dots, 8\}$의 원소가 짝수 개인 부분집합과 하나씩 대응하므로 $|D| = 2^7$이다. $t$에서는 첫째 쌍의 두 값이 다르므로 $t \notin D$이고 $|C| = 2 \cdot 2^7 = 2^8$이다. 선형 부호의 (1)의 (iii)에 의해 $C$의 차원은 $8$이다.

$D$의 원소의 해밍 무게는 짝수의 두 배이므로 $4$의 배수이다. $t + D$의 원소는 쌍마다 두 값 가운데 정확히 하나가 $[1]$이므로 해밍 무게가 $8$이다. 따라서 $C$는 이중 짝수 부호이고, 차원이 $16/2$이므로 이중 짝수 부호의 (2)에 의해 자기 쌍대 부호이다.

$C'$은 덧셈에 대해 닫혀 있으므로 이진 선형 부호이다. 이중 짝수 부호의 (5)에 의해 원소는 $16^2 = 2^8$개이고, $\operatorname{wt}(x \mid y) = \operatorname{wt}(x) + \operatorname{wt}(y)$는 $4$의 배수이다. 같은 까닭으로 $C'$도 이중 짝수인 자기 쌍대 부호이다.

**2.** $D$에서 해밍 무게가 $2j$인 것은 $j$가 짝수일 때 $C(8, j)$개이다([[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)). $j = 0, 2, 4, 6, 8$에서 차례로 $1, 28, 70, 28, 1$이다. $t + D$의 $128$개는 모두 무게가 $8$이다. 그래서 $C$에서는
$$
1, \quad 28, \quad 198, \quad 28, \quad 1
$$
이다. $C'$에서는 $\mathcal{H}_8$의 무게 $0$, $4$, $8$인 부호어가 $1$, $14$, $1$개이므로 무게의 합이 $0$, $4$, $8$, $12$, $16$인 쌍은 차례로 $1$, $2 \cdot 14 = 28$, $14^2 + 2 = 198$, $28$, $1$개이다. 두 부호에서 개수가 모두 같다.

**3.** 단어에서 값이 $[1]$인 좌표의 번호 전체를 그 단어의 받침이라 부르자. 옮길 수 있다고 하자. $C'$에서 해밍 무게가 $4$인 부호어는 $(x \mid 0)$과 $(0 \mid y)$의 꼴이 $14$개씩이고, 앞의 것과 뒤의 것의 받침은 만나지 않는다. 좌표의 순서를 되돌리면 $C$의 무게 $4$인 부호어 $28$개도 공집합이 아닌 두 무리로 나뉘고, 서로 다른 무리의 두 부호어는 받침이 만나지 않는다.

$C$의 무게 $4$인 부호어는 $i \ne j$인 두 쌍에서만 값이 $[1]$인 단어 $g_{i,j} = g_{j,i}$이다. $g_{i,j}$와 $g_{k,l}$이 주어졌을 때, $i = k$이면 두 받침이 만나므로 같은 무리에 든다. $i \ne k$이면 $g_{i,k}$의 받침은 $g_{i,j}$의 받침과도 $g_{k,l}$의 받침과도 만나므로 셋이 같은 무리에 든다. 그래서 $28$개가 모두 한 무리에 들고, 두 무리가 공집합이 아니라는 것에 어긋난다.
:::

:::exercise[차원 24의 세 격자에서 노름의 제곱이 4인 원소]
$\mathfrak{E} = \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$이고 $\mathcal{G}$는 확장 이진 골레이 부호이다.

1. $a_{\mathfrak{E}}(4)$와 $a_{\mathfrak{L}(\mathrm{D}_{24})^{+}}(4)$를 구하라.
2. $\mathcal{G}$에서 해밍 무게가 $8$인 부호어는 $759$개임을 보여라. (마지막 좌표를 지운 $\mathcal{G}^{(24)}$가 완전 부호라는 것을 해밍 무게가 $4$인 단어에 써 보라.)
3. $a_{\mathfrak{L}_{\mathcal{G}}}(4)$를 구하라.
:::

:::solution
**1.** $x \frown y \frown z \in \mathfrak{E}$의 노름의 제곱은 세 노름의 제곱의 합이고 각각은 $0$ 이상인 짝수이다. 합이 $4$인 것은 하나가 $4$이고 나머지가 $0$이거나, 둘이 $2$이고 하나가 $0$일 때이다. [[theta-series-of-e8|𝔏(E₈)의 세타 급수]]의 (3)에 의해 노름의 제곱이 $2$, $4$인 원소는 $240$개, $240 \cdot 9 = 2160$개이므로
$$
\begin{aligned}
a_{\mathfrak{E}}(4) &= 3 \cdot 2160 + 3 \cdot 240^2 \\
&= 179280
\end{aligned}
$$
이다.

$\mathfrak{L}(\mathrm{D}_{24})^{+}$의 원소 가운데 $s + \mathfrak{L}(\mathrm{D}_{24})$에 든 것은 모든 성분의 제곱이 $\frac{1}{4}$ 이상이므로 노름의 제곱이 $6$ 이상이다. 그래서 $\mathfrak{L}(\mathrm{D}_{24})$만 보면 된다. 제곱의 합이 $4$인 정수점은 한 성분이 $\pm 2$이고 나머지가 $0$이거나, 네 성분이 $\pm 1$이고 나머지가 $0$이다. 어느 것이나 성분의 합이 짝수이므로 $\mathfrak{L}(\mathrm{D}_{24})$에 든다. 개수는 $48$과 $C(24, 4) \cdot 2^4 = 10626 \cdot 16 = 170016$이고, $a_{\mathfrak{L}(\mathrm{D}_{24})^{+}}(4) = 170064$이다.

**2.** 해밍 무게가 $4$인 $y \in \mathbb{Z}_2^{23}$은 $C(23, 4) = 8855$개이다. [[extended-golay-code|확장 이진 골레이 부호]]의 (5)와 [[perfect-code|완전 부호]]의 (1)에 의해, $y$마다 해밍 거리가 $3$ 이하인 부호어 $c \in \mathcal{G}^{(24)}$가 꼭 하나 있다. $0$과 $y$의 거리는 $4$이므로 $c \ne 0$이고, 최소 거리가 $7$이므로 $\operatorname{wt}(c) \ge 7$이다. 한편 $\operatorname{wt}(c) \le \operatorname{wt}(y) + 3 = 7$이다([[hamming-weight|해밍 무게]]의 (5)의 (ii)). 따라서 $\operatorname{wt}(c) = 7$이다. 두 단어가 함께 $[1]$인 자리가 $m$개이면 [[doubly-even-self-dual-codes|이중 짝수 부호]]의 (1)에 의해 거리는 $4 + 7 - 2m$이고, 이것이 $3$ 이하이며 $m \le 4$이므로 $m = 4$이다. 곧 $y$가 $[1]$인 자리에서 $c$도 모두 $[1]$이다.

거꾸로 해밍 무게가 $7$인 부호어 $c$마다, $c$가 $[1]$인 자리 가운데 넷을 고른 $y$는 $C(7, 4) = 35$개이고 $c$와의 거리는 $3$이다. 그러므로 $\mathcal{G}^{(24)}$에서 무게가 $7$인 부호어는 $\frac{8855}{35} = 253$개이다. 확장 이진 골레이 부호의 (4)에 의해 $\mathcal{G}$에는 무게가 $7$인 부호어가 없으므로, 이 $253$개는 $\mathcal{G}$의 무게 $8$인 부호어 가운데 마지막 좌표가 $[1]$인 것과 하나씩 대응한다.

확장 이진 골레이 부호의 (5)는 모든 $s$에서 성립하므로 마지막 좌표를 $s$번째 좌표로 바꾸어도 개수는 $253$이다. 무게가 $8$인 부호어가 $A_8$개이면, 부호어와 그 $[1]$인 자리의 쌍을 두 가지로 세어 $8A_8 = 24 \cdot 253$이고 $A_8 = 759$이다.

**3.** $\mathfrak{L}_{\mathcal{G}}$의 원소는 $\rho(x) \in \mathcal{G}$인 $x \in \mathbb{Z}^{24}$로 $\frac{1}{\sqrt{2}}x$로 쓰인다. 노름의 제곱이 $4$인 것은 $x_1^2 + \cdots + x_{24}^2 = 8$일 때이다. $\rho(x)$의 해밍 무게는 홀수인 성분의 개수이므로 $8$ 이하이고, 확장 이진 골레이 부호의 (4)에 의해 $0$이거나 $8$이다.

- $0$이면 성분이 모두 짝수이고 $\bigl(\frac{x_i}{2}\bigr)^2$의 합이 $2$이다. 두 성분이 $\pm 2$이고 나머지가 $0$이므로 $C(24, 2) \cdot 4 = 1104$개이다.
- $8$이면 홀수인 여덟 성분의 제곱의 합이 이미 $8$ 이상이다. 그래서 여덟 성분은 $\pm 1$이고 나머지는 $0$이다. 부호어마다 $2^8$개이므로 $759 \cdot 256 = 194304$개이다.

더하면 $a_{\mathfrak{L}_{\mathcal{G}}}(4) = 195408$이다. 노름의 제곱이 $2$인 원소는 [[golay-code-lattice|골레이 부호의 격자]]의 (3)에 의해 이 격자가 셋 가운데 가장 적지만, $4$인 원소는 가장 많다.
:::

:::exercise[여부피가 $\sqrt{2}$인 짝수 격자]
$\mathbb{R}^n$의 짝수 격자가 가질 수 있는 가장 작은 여부피를 생각한다.

1. $v \in \mathfrak{L}(\mathrm{E}_8)$이 $\lVert v \rVert^2 = 2$를 만족할 때, $\mathfrak{L}(\mathrm{E}_8) \cap v^\perp$는 $7$차원 부분공간 $v^\perp$의 짝수 격자이고 여부피가 $\sqrt{2}$임을 보여라.
2. $n$을 $8$로 나눈 나머지가 $1$이거나 $7$이면, $\mathbb{R}^n$의 짝수 격자의 여부피의 최솟값은 $\sqrt{2}$임을 보여라.
3. $n$이 $8$의 배수이면 최솟값은 얼마인가?
4. $\mathbb{R}^7$의 정수 격자로 말을 바꾸면 최솟값은 얼마인가? 2의 증명의 어느 곳에서 짝수 격자라는 가정이 쓰였는가?
:::

:::solution
**1.** [[e8-lattice|격자 𝔏(E₈)]]의 (1)에 의해 $v$는 $\mathfrak{L}(\mathrm{E}_8)^{*} = \mathfrak{L}(\mathrm{E}_8)$의 원소이다. $v = mw$이고 $m$이 자연수, $w \in \mathfrak{L}(\mathrm{E}_8)$이면 $2 = m^2\lVert w \rVert^2$이고 $w \ne 0$이므로 격자 𝔏(E₈)의 (2)에 의해 $\lVert w \rVert^2 \ge 2$이다. 따라서 $m = 1$이고 $v$는 원시 벡터이다.

[[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (3)의 (i), (ii)에 의해 $v^\perp$는 $\mathfrak{L}(\mathrm{E}_8)$의 원소로 생성되는 $7$차원 부분공간이고
$$
\begin{aligned}
&\operatorname{covol}_{v^\perp}(\mathfrak{L}(\mathrm{E}_8) \cap v^\perp) \\
&\quad = \lVert v \rVert \cdot 1 = \sqrt{2}
\end{aligned}
$$
이다. [[lattice-in-a-subspace|부분공간의 격자]]의 (5)에 의해 $\mathfrak{L}(\mathrm{E}_8) \cap v^\perp$는 $v^\perp$의 격자이고, $\mathfrak{L}(\mathrm{E}_8)$이 짝수 격자이므로 이것도 짝수 격자이다.

**2.** (한계) $\mathfrak{L}$이 $\mathbb{R}^n$의 짝수 격자이면 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (1)에 의해 정수 격자이고 $\operatorname{covol}(\mathfrak{L})^2$은 자연수이다. 이것이 $1$이면 $\mathfrak{L}$은 짝수 격자이면서 유니모듈러 격자이고, [[dimension-of-even-unimodular-lattices|짝수 유니모듈러 격자의 차원]]의 (1)에 의해 $n$이 $8$의 배수여야 한다. $n$은 $8$의 배수가 아니므로 $\operatorname{covol}(\mathfrak{L})^2 \ge 2$이다.

(예) 1의 격자는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (4)의 (iv)에 의해 $\mathbb{R}^7$의 어떤 격자 $\mathfrak{N}$과 등거리 동치이다. 정수 격자, 짝수 격자, 유니모듈러 격자의 (3)과 격자의 그람 행렬의 (4)의 (v)에 의해 $\mathfrak{N}$은 여부피가 $\sqrt{2}$인 짝수 격자이다. 또 $\sqrt{2}\,\mathbb{Z} = \{\sqrt{2}\,m : m \in \mathbb{Z}\}$는 $\mathbb{R}^1$의 격자로서 노름의 제곱이 $2m^2$이므로 짝수 격자이고 여부피는 $\sqrt{2}$이다.

$n = 8k + 7$($k \ge 0$)이면 $\mathfrak{N}$과 $k$개의 $\mathfrak{L}(\mathrm{E}_8)$의 직교합을, $n = 8k + 1$($k \ge 0$)이면 $\sqrt{2}\,\mathbb{Z}$와 $k$개의 $\mathfrak{L}(\mathrm{E}_8)$의 직교합을 잡는다. 정수 격자, 짝수 격자, 유니모듈러 격자의 (4)의 (iii)을 되풀이하면 이것은 $\mathbb{R}^n$의 짝수 격자이고 여부피는 $\sqrt{2} \cdot 1^k = \sqrt{2}$이다.

**3.** $1$이다. 정수 격자의 여부피의 제곱은 자연수이므로 $1$보다 작을 수 없고, 짝수 유니모듈러 격자의 차원의 (1)에 의해 여부피가 $1$인 짝수 격자가 있다.

**4.** 최솟값은 $1$이다. $\mathbb{Z}^7$이 여부피가 $1$인 정수 격자이고, $1$보다 작을 수 없는 까닭은 3과 같다. 2에서 짝수라는 가정은 여부피가 $1$인 것을 짝수 유니모듈러 격자의 차원의 (1)로 없애는 곳에서 쓰였다.
:::
