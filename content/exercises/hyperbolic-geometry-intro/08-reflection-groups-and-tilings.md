---
written_by: Claude
status: reviewed
sources:
  - ref: martelli-geometric-topology
    loc: "3.3.1 Triangles, p.84; 3.4.8 Flat tori, Exercise 3.4.13, p.96"
added: 2026-12-24
---

:::exercise[π/4 로 만나는 두 거울]
$L_1$을 허수축, $L_2$를 쌍곡 직선 $|z - 1| = \sqrt{2}$라 하고
$$
\begin{aligned}
A_1 &= \{z \in \mathfrak{H} : \operatorname{Re} z > 0\}, \\
A_2 &= \{z \in \mathfrak{H} : |z - 1| > \sqrt{2}\}
\end{aligned}
$$
라 하자. $s_j = \operatorname{Ref}_{L_j}$이고 $W = \langle \{s_1, s_2\} \rangle$이다.

1. $A_1$과 $A_2$가 이루는 각이 $\dfrac{\pi}{4}$임을 보여라.
2. $W$의 원소를 모두 $z$의 식으로 적고, 저마다 $s_1$, $s_2$에 관한 낱말의 길이를 적어라.
3. $W \cdot 2i$를 구하라. 이 궤도의 점 가운데 $A_1 \cup L_1$과 $A_2 \cup L_2$에 모두 드는 것은 몇 개인가?
:::

:::solution
**(1)** $|i - 1| = \sqrt{2}$이므로 두 직선은 $P = i$에서 만난다. 정규화된 계수를 $n_1 = (0, 1, 0)$, $n_2 = \tfrac{1}{2\sqrt{2}}(1, -2, -1)$로 잡으면 $A_1$, $A_2$는 저마다 $f_{n_1} > 0$, $f_{n_2} > 0$인 점의 집합이고, $\langle n_1, n_2 \rangle = -\tfrac{1}{\sqrt{2}}$이다. [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 $R_1$, $R_2$는 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)의 두 반직선이므로, 둘 사이의 각은 $\arccos\tfrac{1}{\sqrt{2}} = \tfrac{\pi}{4}$이다.

**(2)** 두 쌍곡 반사의 (3)에서 $m = 4$이고 $W$의 원소는 여덟이다. 두 반사는
$$
\begin{aligned}
s_1(z) &= -\overline{z}, \\
s_2(z) &= 1 + \frac{2}{\overline{z} - 1} = \frac{\overline{z} + 1}{\overline{z} - 1}
\end{aligned}
$$
이고, 차례로 합성하면 다음과 같다.

- 길이 $0$: $z$
- 길이 $1$: $s_1(z) = -\overline{z}$, $s_2(z) = \tfrac{\overline{z} + 1}{\overline{z} - 1}$
- 길이 $2$: $(s_1s_2)(z) = \tfrac{1 + z}{1 - z}$, $(s_2s_1)(z) = \tfrac{z - 1}{z + 1}$
- 길이 $3$: $(s_1s_2s_1)(z) = \tfrac{1 - \overline{z}}{1 + \overline{z}}$, $(s_2s_1s_2)(z) = \tfrac{1}{\overline{z}}$
- 길이 $4$: $(s_1s_2)^2(z) = (s_2s_1)^2(z) = -\tfrac{1}{z}$

같은 진술의 (ii)에서 길이가 $|k|$인 원소는 $-4 < k \le 4$인 정수 $k$마다 하나씩이므로 길이 $0, 1, 2, 3, 4$인 원소의 개수는 $1, 2, 2, 2, 1$이고, 위의 여덟은 서로 다르므로 이것이 전부이다.

**(3)** 여덟 식에 $2i$를 넣으면
$$
2i, \quad \frac{i}{2}, \quad \frac{3 + 4i}{5}, \quad \frac{-3 + 4i}{5}
$$
가 두 번씩 나온다. $2i$는 $L_1$의 점이고 안정자는 $\{1, s_1\}$이므로 궤도의 점이 $\tfrac{8}{2} = 4$개인 것과 맞는다. $\tfrac{-3 + 4i}{5}$는 $A_1 \cup L_1$에 들지 않는다. $\bigl|\tfrac{i}{2} - 1\bigr|^2 = \tfrac{5}{4}$, $\bigl|\tfrac{3 + 4i}{5} - 1\bigr|^2 = \tfrac{4}{5}$는 $2$보다 작으므로 이 두 점은 $A_2 \cup L_2$에 들지 않는다. $|2i - 1|^2 = 5$이므로 두 집합에 모두 드는 점은 $2i$ 하나이다. 이것은 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]]의 (3)이 말하는 대로이다.
:::

:::exercise[넓이가 π 인 정다각형 타일]
$n$, $k$가 $3$ 이상인 정수이고 $(n - 2)(k - 2) > 4$라 하자.

1. $\{n, k\}$ 타일 깔기의 정$n$각형 타일의 쌍곡 넓이가 $\pi$인 $(n, k)$를 모두 구하라.
2. $\{6, 4\}$와 $\{4, 8\}$에서 정$n$각형 타일의 반지름 $R$와 변의 길이 $l$의 쌍곡코사인을 구하라.
3. 정$n$각형 타일 하나를 정하면, 그것과 다르면서 그것과 만나는 정$n$각형 타일이 정확히 $n(k - 2)$개임을 보여라. (1)의 경우마다 이 수를 구하라.
:::

:::solution
**(1)** [[regular-hyperbolic-tilings|쌍곡 정다각형의 타일 깔기]]의 (5)에 의해 조건은 $(n - 2)(k - 2) - 4 = k$이다. $n - 2 = (n - 3) + 1$이고 $k = (k - 2) + 2$이므로 이것은
$$
(n - 3)(k - 2) = 6
$$
과 같다. $k - 2$는 $1$, $2$, $3$, $6$ 가운데 하나이고, $(n, k)$는
$$
(9, 3), \quad (6, 4), \quad (5, 5), \quad (4, 8)
$$
이다. 네 경우의 $(n - 2)(k - 2)$는 $7$, $8$, $9$, $12$로 모두 $4$보다 크다.

**(2)** 같은 항목의 (5)에서 $\cosh l = 2\bigl(\cosh\tfrac{l}{2}\bigr)^2 - 1$과 함께 셈한다. $\{6, 4\}$에서는
$$
\begin{aligned}
\cosh R &= \frac{(\sqrt{3}/2)(\sqrt{2}/2)}{(1/2)(\sqrt{2}/2)} = \sqrt{3}, \\
\Bigl(\cosh\frac{l}{2}\Bigr)^2 &= \frac{3/4}{1/2} = \frac{3}{2}
\end{aligned}
$$
이므로 $\cosh l = 2$이다. $\{4, 8\}$에서는 $\bigl(\sin\tfrac{\pi}{8}\bigr)^2 = \tfrac{1}{2}\bigl(1 - \cos\tfrac{\pi}{4}\bigr) = \tfrac{2 - \sqrt{2}}{4}$와
$$
\frac{\cos(\pi/8)}{\sin(\pi/8)} = \frac{1 + \cos(\pi/4)}{\sin(\pi/4)} = 1 + \sqrt{2}
$$
에서
$$
\begin{aligned}
\cosh R &= 1 + \sqrt{2}, \\
\Bigl(\cosh\frac{l}{2}\Bigr)^2 &= \frac{1/2}{(2 - \sqrt{2})/4} \\
&= 2 + \sqrt{2}
\end{aligned}
$$
이므로 $\cosh l = 3 + 2\sqrt{2}$이다. 넓이가 같아도 크기는 다르다.

**(3)** 정한 타일을 $\mathcal{N}$이라 하자. 같은 항목의 (4)의 (iii)에 의해 $\mathcal{N}$과 만나는 다른 타일은 $\mathcal{N}$과 꼭짓점 하나에서만 만나거나 변 하나에서 만난다. 앞의 것의 개수를 $u$, 뒤의 것의 개수를 $v$라 하자. 변마다 그것을 함께 갖는 다른 타일이 정확히 하나이고((iv)), 한 타일이 $\mathcal{N}$과 두 변을 함께 갖지는 않으므로 $v = n$이다.

$\mathcal{N}$의 꼭짓점 $P$와, $P$를 원소로 갖는 다른 타일의 순서쌍을 두 가지로 센다. 꼭짓점마다 다른 타일이 $k - 1$개이므로 $n(k - 1)$개이다. 한편 꼭짓점 하나에서만 만나는 타일은 한 번, 변 하나에서 만나는 타일은 그 변의 두 끝에서 두 번 세어지므로 $u + 2v$개이다. 따라서
$$
u + v = n(k - 1) - n = n(k - 2)
$$
이다. $(9, 3)$, $(6, 4)$, $(5, 5)$, $(4, 8)$에서 차례로 $9$, $12$, $15$, $24$이다.
:::

:::exercise[거울에 비추어 방으로 돌아오기]
$A_1, \dots, A_k$가 거울 반평면 열이고 $C$가 열린 방, $L_i$가 $A_i$의 경계 직선, $s_i = \operatorname{Ref}_{L_i}$이며 $\Gamma$가 반사군이라 하자. $\gamma \in \Gamma$이고 $z \in \gamma C$라 한다. 점 $z$에서 시작하여, 지금의 점이 어떤 $A_i$에 들지 않으면 그런 $i$를 하나 골라 점을 $s_i$로 옮기는 일을 되풀이한다.

1. $i$를 어떻게 고르든 이 일은 정확히 $\operatorname{wl}(\gamma)$번 뒤에 $C$의 점에서 끝남을 보여라. 끝나는 점은 고르는 방법과 무관함을 보여라.
2. $s_1(z) = -\overline{z}$, $s_2(z) = 1 - \overline{z}$, $s_3(z) = \dfrac{1}{\overline{z}}$인 [[reflections-and-the-modular-group|반사로 보는 모듈러 군]]의 거울 반평면 열과 $z = \dfrac{3 + i}{7}$에 이 일을 하고, $\operatorname{wl}(\gamma)$를 구하라.
3. (2)에서 $z$를 끝나는 점으로 옮기는 $\Gamma$의 원소를 $h_A$ 꼴로 적어라.
:::

:::solution
**(1)** $\operatorname{wl}(\gamma)$에 대한 귀납으로 보인다. [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (1)에 의해 모든 $i$에서 $\gamma C$는 $A_i$에 포함되거나 $\mathfrak{H} - (A_i \cup L_i)$에 포함되고, 뒤의 경우는 정확히 $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) - 1$일 때이다. 그러므로 $z \notin A_i$인 것은 정확히 $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) - 1$일 때이다.

$\operatorname{wl}(\gamma) = 0$이면 $\gamma = 1$이고 $z \in C$이므로 할 일이 없다. $\operatorname{wl}(\gamma) \ge 1$이면 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 (1)의 (iii)에 의해 길이를 하나 줄이는 $i$가 있으므로 $z$는 그 $A_i$에 들지 않는다. 고른 $i$가 무엇이든 $s_i(z) \in s_i\gamma C$이고 $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) - 1$이므로, 귀납 가정에 의해 그 뒤로 정확히 $\operatorname{wl}(\gamma) - 1$번 만에 끝난다.

끝날 때까지 쓴 반사를 모두 합성한 것을 $g$라 하면 $g(z) \in C$이고 $g(z) \in g\gamma C$이다. 같은 항목의 (2)에 의해 $g\gamma = 1$, 곧 $g = \gamma^{-1}$이므로 끝나는 점은 언제나 $\gamma^{-1}(z)$이다.

**(2)** $A_1$, $A_2$, $A_3$은 저마다 $\operatorname{Re} z > 0$, $\operatorname{Re} z < \tfrac{1}{2}$, $|z| > 1$로 정한 집합이다. 점을 차례로 옮긴다.

- $\tfrac{3 + i}{7}$: $|z|^2 = \tfrac{10}{49}$이므로 $A_3$에만 들지 않는다. $s_3$으로 옮기면 $\tfrac{21 + 7i}{10}$이다.
- $\tfrac{21 + 7i}{10}$: $A_2$에만 들지 않는다. $s_2$로 옮기면 $\tfrac{-11 + 7i}{10}$이다.
- $\tfrac{-11 + 7i}{10}$: $|z|^2 = \tfrac{170}{100}$이고 $A_1$에만 들지 않는다. $s_1$로 옮기면 $\tfrac{11 + 7i}{10}$이다.
- $\tfrac{11 + 7i}{10}$: $A_2$에만 들지 않는다. $s_2$로 옮기면 $\tfrac{-1 + 7i}{10}$이다.
- $\tfrac{-1 + 7i}{10}$: $|z|^2 = \tfrac{1}{2}$이고 $A_1$과 $A_3$에 들지 않는다. $s_1$로 옮기면 $\tfrac{1 + 7i}{10}$, 이어 $s_3$으로 옮기면 $\tfrac{1 + 7i}{5}$이다. $s_3$을 먼저 고르면 $\tfrac{-1 + 7i}{5}$를 거쳐 $s_1$로 같은 점에 이른다.

$\tfrac{1 + 7i}{5}$의 실수부는 $\tfrac{1}{5}$이고 $|z|^2 = 2$이므로 이 점은 $C$에 든다. 여섯 번 옮겼으므로 $\operatorname{wl}(\gamma) = 6$이다.

**(3)** 옮긴 순서대로 합성하면 $s_3s_1 \cdot s_2s_1 \cdot s_2s_3$이다. 반사로 보는 모듈러 군의 (2)에서 $s_1s_3 = h_S$, $s_2s_1 = h_T$이고 $s_1$과 $s_3$은 교환되므로 $s_3s_1 = h_S$, $s_2s_3 = (s_2s_1)(s_1s_3) = h_Th_S$이다. 따라서 이 원소는
$$
\begin{aligned}
h_{ST^2S}(z) &= \frac{-1}{-1/z + 2} \\
&= \frac{z}{1 - 2z}
\end{aligned}
$$
이다. $z = \tfrac{3 + i}{7}$을 넣으면 $\tfrac{3 + i}{1 - 2i} = \tfrac{1 + 7i}{5}$로 (2)의 점이 나온다.
:::

:::exercise[삼각형군 안의 삼각형군]
$p$, $q$, $r$와 $p'$, $q'$, $r'$은 저마다 역수의 합이 $1$보다 작은 $2$ 이상의 정수라 하자. $\Gamma = \operatorname{TriGrp}(p, q, r)$, $\Gamma' = \operatorname{TriGrp}(p', q', r')$이고 $\Gamma' \subseteq \Gamma$라 한다.

1. $\Gamma'$의 지표가 유한하고 다음과 같음을 보여라. 또 $p'$, $q'$, $r'$은 저마다 $p$, $q$, $r$ 가운데 하나를 나눔을 보여라.
   $$
   [\Gamma : \Gamma'] = \frac{1 - \dfrac{1}{p'} - \dfrac{1}{q'} - \dfrac{1}{r'}}{1 - \dfrac{1}{p} - \dfrac{1}{q} - \dfrac{1}{r}}
   $$
2. $\operatorname{TriGrp}(2, 3, 7)$을 진부분군으로 갖는 쌍곡 삼각형군이 없음을 보여라.
3. $\operatorname{TriGrp}(3, 4, 5)$의 진부분군인 쌍곡 삼각형군이 없음을 보여라.
:::

:::solution
**(1)** [[hyperbolic-triangle-groups|쌍곡 삼각형군]]의 (6)에 의해 모든 $\Gamma$-조각과 모든 $\Gamma'$-조각은 저마다 분모와 분자에 $\pi$를 곱한 쌍곡 넓이를 갖는다. [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (3)의 (ii)에 의해 지표는 유한하고 넓이의 비와 같다.

같은 항목의 (5)에 의해 $\Gamma'$에는 $h_A$ 꼴이고 위수가 $p'$인 원소가 있다. 이것은 $1$이 아닌 $\Gamma$의 원소이므로 (4)의 (ii)에 의해 $p'$은 $p$, $q$, $r$ 가운데 하나를 나눈다. $q'$과 $r'$도 같다.

**(2)** $\Gamma' = \operatorname{TriGrp}(2, 3, 7)$이 $\Gamma$의 진부분군이면 지표는 $2$ 이상이다. 그러면 $\Gamma$-조각의 넓이는 $\tfrac{\pi}{42}$의 반 이하가 되어, 언제나 $\tfrac{\pi}{42}$ 이상이라는 (6)과 어긋난다.

**(3)** $1 - \tfrac{1}{3} - \tfrac{1}{4} - \tfrac{1}{5} = \tfrac{13}{60}$이다. $\Gamma'$이 $\operatorname{TriGrp}(3, 4, 5)$의 진부분군이면 지표는 $2$ 이상이므로
$$
1 - \frac{1}{p'} - \frac{1}{q'} - \frac{1}{r'} \ge \frac{26}{60}
$$
이다. 그런데 $p'$, $q'$, $r'$은 저마다 $3$, $4$, $5$ 가운데 하나를 나누므로 모두 $5$ 이하이고, 왼쪽은 $1 - \tfrac{3}{5} = \tfrac{24}{60}$ 이하이다. 두 부등식은 함께 성립하지 않는다. 약수에 관한 조건이 넓이에 관한 조건과 부딪친 것이다. $\operatorname{TriGrp}(3, 4, 5)$에 다른 진부분군이 없다는 말은 아니다. 예컨대 $h_A$ 꼴인 원소 전체는 지표가 $2$인 부분군이다.
:::

:::exercise[직각 다각형의 변에 색 칠하기]
$m \ge 5$이고 $\mathcal{P}$가 각이 모두 $\dfrac{\pi}{2}$인 쌍곡 볼록 $m$각형이라 하자. $\Gamma$는 $\mathcal{P}$의 반사군이고, 변의 순서대로 $s_1, \dots, s_m$은 변을 품는 직선에 대한 쌍곡 반사이다. $V = \mathbb{Z}_2 \times \mathbb{Z}_2$를 덧셈군으로 본다.

1. 이웃한 두 변에는 서로 다른 원소가 놓이도록 변마다 $V$의 $0$이 아닌 원소 $v_1, \dots, v_m$을 놓을 수 있음을 보여라($s_m$과 $s_1$의 변도 이웃한다). 이렇게 놓으면 모든 $i$에서 $\varphi(s_i) = v_i$인 준동형 $\varphi : \Gamma \to V$가 정확히 하나 있고 전사임을 보여라.
2. $K = \operatorname{Ker}\varphi$라 하자. 모든 $z \in \mathfrak{H}$에서 $K_z = \{1\}$이고 $[\Gamma : K] = 4$임을 보여라. $K$-조각의 쌍곡 넓이를 구하라.
3. $\Delta$가 $\Gamma$의 지표가 유한한 부분군이고 모든 $z \in \mathfrak{H}$에서 $\Delta_z = \{1\}$이면 $[\Gamma : \Delta]$는 $4$의 배수임을 보여라.
:::

:::solution
**(1)** $V$의 $0$이 아닌 원소는 셋이다. 이것을 $\alpha$, $\beta$, $\alpha + \beta$라 하자. $m$이 짝수이면 $\alpha$와 $\beta$를 번갈아 놓는다. $m$이 홀수이면 $v_1, \dots, v_{m-1}$에 $\alpha$와 $\beta$를 번갈아 놓고 $v_m = \alpha + \beta$로 둔다. $v_{m-1} = \beta$이고 $v_1 = \alpha$이므로 이웃한 것끼리 다르다.

$\mathcal{P}$는 반사 다각형이고, 만나는 쌍은 이웃한 두 변의 쌍이며 그 정수는 모두 $2$이다([[reflection-polygon|거울 반평면 열과 반사 다각형]]의 (4)). [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (3)에 의해 $\Gamma$의 표시의 관계는 $a_i^2 = 1$과, 이웃한 $i$, $j$에 대한 $(a_ia_j)^2 = 1$이다. $V$의 모든 원소는 두 배 하면 $0$이므로 $a_i$를 $v_i$로 보내는 함수는 이 관계를 모두 지킨다. [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 $\varphi$가 정확히 하나 있다. $v_1$과 $v_2$는 서로 다른 $0$이 아닌 원소이므로 $0$, $v_1$, $v_2$, $v_1 + v_2$가 $V$의 네 원소 전부이고, $\varphi$는 전사이다.

**(2)** [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\Gamma/K$의 원소는 $4$개이다. 곧 $[\Gamma : K] = 4$이다.

$x \in \mathcal{P}$라 하자. [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]]의 (4)에 의해 $\Gamma_x$는 $\{1\}$이거나, $\{1, s_i\}$이거나, 이웃한 $i$, $j$에 대한 $\{1, s_i, s_j, s_is_j\}$이다. $1$이 아닌 원소에서 $\varphi$의 값은 $v_i$, $v_j$, $v_i + v_j$ 가운데 하나이고, $v_i \ne v_j$이므로 어느 것도 $0$이 아니다. 따라서 $\Gamma_x \cap K = \{1\}$이다. 아무 $z \in \mathfrak{H}$는 $\gamma \in \Gamma$와 $x \in \mathcal{P}$로 $z = \gamma(x)$이고 $\Gamma_z = \gamma\Gamma_x\gamma^{-1}$이다. $K$는 정규부분군이므로
$$
\begin{aligned}
K_z &= \gamma\Gamma_x\gamma^{-1} \cap K \\
&= \gamma(\Gamma_x \cap K)\gamma^{-1} = \{1\}
\end{aligned}
$$
이다.

$\mathcal{P}$의 넓이는 $\bigl(m - 2 - \tfrac{m}{2}\bigr)\pi = \tfrac{m - 4}{2}\pi$이고 $\mathcal{P}$는 $\Gamma$-조각이므로, [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (3)의 (i)에 의해 $K$-조각의 넓이는 $2(m - 4)\pi$이다.

**(3)** $x$를 $\mathcal{P}$의 꼭짓점이라 하면 $\Gamma_x$의 원소는 $4$개이다. $\Gamma_x$는 유한집합 $\Gamma/\Delta$에 왼쪽 곱으로 작용한다. $g \in \Gamma_x$, $g\gamma\Delta = \gamma\Delta$이면 $\gamma^{-1}g\gamma$는 $\Delta$의 원소이고 $\gamma^{-1}(x)$를 고정하므로 $1$이고, 따라서 $g = 1$이다. 안정자가 모두 자명하므로 모든 궤도의 원소는 $4$개이고([[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)), $4$는 $[\Gamma : \Delta]$를 나눈다([[class-equation|류 방정식]]의 (1)). (2)의 $K$는 이 조건을 만족하는 부분군 가운데 지표가 가장 작다.
:::

:::exercise[이상 삼각형의 세 거울]
$$
\begin{aligned}
A_1 &= \{z \in \mathfrak{H} : \operatorname{Re} z > 0\}, \\
A_2 &= \{z \in \mathfrak{H} : \operatorname{Re} z < 1\}, \\
A_3 &= \Bigl\{z \in \mathfrak{H} : \Bigl|z - \frac{1}{2}\Bigr| > \frac{1}{2}\Bigr\}
\end{aligned}
$$
라 하고, 경계 직선을 $L_i$, $s_i = \operatorname{Ref}_{L_i}$, $\Delta = \langle \{s_1, s_2, s_3\} \rangle$라 하자.

1. $A_1$, $A_2$, $A_3$이 거울 반평면 열임을 보이고, 닫힌 방의 쌍곡 넓이와 $\Delta$의 표시를 구하라.
2. [[reflections-and-the-modular-group|반사로 보는 모듈러 군]]의 군을 $\Gamma$라 하면 $\Delta \subseteq \Gamma$이고 $[\Gamma : \Delta] = 6$임을 보여라.
3. $\Delta$의 $h_A$ 꼴인 원소 전체 $\Delta^{+}$는, $a$와 $d$는 홀수이고 $b$와 $c$는 짝수인 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$가 주는 $h_A$ 전체임을 보여라.
4. (3)과 같은 홀짝을 갖는 $SL_2(\mathbb{Z})$의 모든 행렬은 $U = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $V = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$과 그 역행렬의 곱이거나 그 곱의 $-1$배임을 보이고, $\begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix}$을 그렇게 써라.
:::

:::solution
**(1)** 바깥은 저마다 $\operatorname{Re} z \le 0$, $\operatorname{Re} z \ge 1$, $\bigl|z - \tfrac{1}{2}\bigr| \le \tfrac{1}{2}$인 점의 집합이다. 셋째의 점은 허수부가 양수이므로 $\bigl|\operatorname{Re} z - \tfrac{1}{2}\bigr| < \tfrac{1}{2}$이고, 앞의 둘과 만나지 않는다. 앞의 둘도 서로 만나지 않는다. $\tfrac{1}{2} + i$는 세 $A_i$에 모두 든다. 따라서 세 쌍이 모두 떨어진 쌍인 거울 반평면 열이다.

닫힌 방은 $\operatorname{Fill}(\jmath(0), \jmath(1), [1 : 0])$이고 넓이는 $\pi$이다([[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]]의 (4)). [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (3)에 의해 $\Delta$는 $a_i$에서 $s_i$를 값으로 하는 함수로 표시
$$
\begin{aligned}
\langle a_1, a_2, a_3 \mid{} &a_1^2 = 1,\ a_2^2 = 1, \\
&a_3^2 = 1 \rangle
\end{aligned}
$$
을 갖는다.

**(2)** 세 반사는
$$
\begin{gathered}
s_1(z) = -\overline{z}, \quad s_2(z) = 2 - \overline{z}, \\
s_3(z) = \frac{1}{2} + \frac{1/4}{\overline{z} - 1/2} = \frac{\overline{z}}{2\overline{z} - 1}
\end{gathered}
$$
이다. 성분이 정수이고 행렬식이 $-1$인 행렬 $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} -1 & 2 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$이 이것들을 준다. 반사로 보는 모듈러 군의 (2)에 의해 셋은 모두 $\Gamma$의 원소이다. (1)의 닫힌 방은 넓이가 $\pi$인 $\Delta$-조각이고 $\mathbf{F}^{+}$는 넓이가 $\tfrac{\pi}{6}$인 $\Gamma$-조각이므로, [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (3)의 (ii)에 의해 지표는 유한하고 $6$이다.

**(3)** 문제의 $h_A$ 전체를 $\Lambda$라 하자. 곱의 성분의 홀짝은 인수의 성분의 홀짝만으로 정해지므로 $\Lambda$는 $\Gamma^{+} = \{h_A : A \in SL_2(\mathbb{Z})\}$의 부분군이다. $\Delta^{+}$는 $s_1s_2$와 $s_1s_3$으로 생성되고(반사군의 표시의 (4))
$$
\begin{aligned}
(s_1s_2)(z) &= z - 2, \\
(s_1s_3)(z) &= \frac{z}{1 - 2z}
\end{aligned}
$$
이므로 $s_1s_2 = h_{U^{-1}}$, $s_1s_3 = h_{V^{-1}}$이고 $\Delta^{+} \subseteq \Lambda$이다.

$\Delta^{+}$는 $\Delta$에서 지표가 $2$이므로 $\Delta^{+}$-조각의 넓이는 $2\pi$이고, $\mathbf{F}$는 넓이가 $\tfrac{\pi}{3}$인 $\Gamma^{+}$-조각이므로 $[\Gamma^{+} : \Delta^{+}] = 6$이다. 한편 $I_2$, $T$, $S$, $TS$, $ST$, $TST$, 곧
$$
\begin{gathered}
\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \
\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \\
\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}, \
\begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}, \
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
\end{gathered}
$$
은 성분의 홀짝이 둘씩 모두 다르다. $h_A\Lambda = h_B\Lambda$이면 $A$와 $B$의 성분의 홀짝이 같으므로, 이 여섯은 $\Lambda$의 서로 다른 잉여류 여섯을 준다.

$g\Delta^{+}$를 $g\Lambda$로 보내는 함수 $\Gamma^{+}/\Delta^{+} \to \Gamma^{+}/\Lambda$는 $\Delta^{+} \subseteq \Lambda$이므로 잘 정의되고 전사이다. 왼쪽의 원소는 $6$개, 오른쪽의 원소는 $6$개 이상이므로 이 함수는 전단사이다. $g \in \Lambda$이면 $g\Delta^{+}$와 $\Delta^{+}$가 모두 $\Lambda$로 가므로 $g\Delta^{+} = \Delta^{+}$, 곧 $g \in \Delta^{+}$이다. 따라서 $\Lambda = \Delta^{+}$이다.

**(4)** $A$가 그런 행렬이면 (3)에 의해 $h_A$는 $h_U$, $h_V$와 그 역함수의 유한 합성이다. $B$를 같은 순서로 곱한 $U$, $V$, $U^{-1}$, $V^{-1}$의 곱이라 하면 $h_A = h_B$이고 $A = B$이거나 $A = -B$이다([[discrete-subgroups-of-sl2r|SL₂(ℝ) 의 이산 부분군]]의 (2)).

주어진 행렬은
$$
\begin{aligned}
UV^{-1}U &= \begin{pmatrix} -3 & 2 \\ -2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} -3 & -4 \\ -2 & -3 \end{pmatrix}
\end{aligned}
$$
이므로 $-UV^{-1}U$이다.
:::
