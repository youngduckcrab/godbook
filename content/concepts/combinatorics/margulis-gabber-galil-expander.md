---
title: 마굴리스–가버–갈릴 회로망
title_en: The Margulis–Gabber–Galil Network
aliases: [마굴리스 회로망, 마굴리스–가버–갈릴 그래프, 마굴리스 그래프, Margulis–Gabber–Galil graph, Margulis–Gabber–Galil expander, Margulis expander]
kind: theorem
field: combinatorics
msc: ["05C48", "05C50"]
level: undergrad
summary: 법 n의 정수의 순서쌍 n²개를 점으로 하고, 각 점을 전단 사상 넷과 그 역이 보내는 여덟 자리와 잇는 8-정칙 회로망을 정한다. 가장 큰 고윳값 8을 하나 뺀 나머지 고윳값의 절댓값이 n과 무관하게 5√2 이하임을 증명하고, 이 회로망이 연결이며 전도도가 고르게 퍼져 있다는 것을 얻는다.
requires: [set-operations, cartesian-product, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, sum-over-a-finite-set, integers-modulo-n, ring-examples, complex-field, complex-conjugate, weighted-network, symmetric-weight-operators, ordered-eigenvalues, expander-mixing-lemma, convergence-rate-of-walks-from-eigenvalues, edge-expansion-constant, edge-expansion-from-spectral-gap, finite-fourier-transform-on-zn-squared, cosine-inequality-for-shears]
proof: full
sources:
  - ref: afp-expander-graphs
    loc: "mgg_graph_step, mgg_graph, Expander_Graphs_MGG.thy:21–31; sym, Expander_Graphs_MGG.thy:131–152; out_deg, Expander_Graphs_MGG.thy:154–171; hoory_8_3, Expander_Graphs_MGG.thy:1136–1194; mgg_numerical_radius_aux, Expander_Graphs_MGG.thy:1198–1242; MGG_bound, mgg_numerical_radius, Expander_Graphs_MGG.thy:1244–1256; 절의 머리말, Expander_Graphs_MGG.thy:3–10"
    checked: original
    note: "출처는 꼭짓점마다 번호 네 개와 부호 ±1 로 이름 붙인 화살표 여덟 개를 두는 다중그래프로 정의하고, 이 항목은 같은 여덟 자리를 회로망의 전도도로 센다. sym 과 out_deg 가 (1)의 (i)이고, mgg_numerical_radius_aux 가 (2)이다. 이차식을 네 전단의 합의 두 배로 바꾸는 셈이 출처와 같다. 출처의 결론은 차수로 나눈 고윳값에 대한 5√2/8 이고, 이 항목의 (3)은 나누지 않은 5√2 이다. 머리말은 구성과 증명의 역사를 적으며 '역사와 맥락'은 그 말이다."
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Isoperimetric constant 의 Notes, p.88"
    checked: original
    note: "식으로 준 확장 그래프족의 첫 구성을 마굴리스(1973)의 것이라 하고, 그것이 카즈단의 성질 (T)에 기댄다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $n$의 정수 $\mathbb{Z}_n$과 동치류 $[k]$, 그 연산은 [[integers-modulo-n|법 n의 정수]]의 것이고, $Z = \mathbb{Z}_n \times \mathbb{Z}_n$과 전단 사상, $2A = A + A$는 [[finite-fourier-transform-on-zn-squared|유한 푸리에 변환과 전단 사상]]의 것이다. 회로망 $(V, c)$와 $c_x$, 연결 회로망은 [[weighted-network|회로망과 전도도]], $c(S, T)$, $e_V$, 인접 사상 $\mathrm{M}_c$와 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $d$-정칙 회로망과 $\sigma(V, c)$는 [[expander-mixing-lemma|섞임 보조정리]], 두 쪽으로 갈라진다는 말은 [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]], $\operatorname{h}(V, c)$는 [[edge-expansion-constant|변 확장 상수]]의 것이다.

$n$은 자연수이다. 전단 사상 $\varphi_1, \varphi_2, \varphi_3, \varphi_4 : Z \to Z$를 $(P, Q)$에서의 값이 차례로
$$
\begin{aligned}
&(P + 2Q,\ Q), \\
&(P + 2Q + [1],\ Q), \\
&(P,\ Q + 2P), \\
&(P,\ Q + 2P + [1])
\end{aligned}
$$
인 함수로 정한다.

**마굴리스–가버–갈릴 회로망.** $x, y \in Z$에 대하여
$$
\begin{aligned}
&\mathsf{mgg}_n(x, y) \\
&= |\{i \in \{1, 2, 3, 4\} : \varphi_i(x) = y\}| \\
&\quad + |\{i \in \{1, 2, 3, 4\} : \varphi_i(y) = x\}|
\end{aligned}
$$
로 정하고, $(Z, \mathsf{mgg}_n)$을 **마굴리스–가버–갈릴 회로망**(Margulis–Gabber–Galil network)이라 한다. 아래에서 $c = \mathsf{mgg}_n$으로 줄여 쓴다. 다음이 성립한다.

1. (모양)
   - (i) $(Z, c)$는 점이 $n^2$개인 $8$-정칙 회로망이다. 전도도는 모두 $0$ 이상인 정수이다.
   - (ii) $x = (P, Q)$이면 $c(x, y)$는 여덟 자리
     $$
     \begin{aligned}
     &(P + 2Q, Q),\ (P, Q + 2P), \\
     &(P + 2Q + [1], Q), \\
     &(P, Q + 2P + [1]), \\
     &(P - 2Q, Q),\ (P, Q - 2P), \\
     &(P - 2Q - [1], Q), \\
     &(P, Q - 2P - [1])
     \end{aligned}
     $$
     가운데 $y$가 적힌 자리의 개수이다.
   - (iii) $n \ge 2$이면 $x \ne y$인 모든 $x, y \in Z$에서 $c(x, y) \le 2$이고, 모든 $x \in Z$에서 $c(x, x) \in \{0, 2, 4\}$이다. $c(([0], [0]), ([0], [0])) = 4$이므로 고리가 있다.
2. (이차식의 어림) $f \in \mathbb{R}^Z$이고 $\sum_{x \in Z} f(x) = 0$이면
   $$
   |\langle \mathrm{M}_c f, f \rangle| \le 5\sqrt{2}\, \lVert f \rVert^2
   $$
   이다.
3. (고윳값) $n \ge 2$이면 $\sigma(Z, c) \le 5\sqrt{2} < 8$이다. 곧 $\lambda^\downarrow_1(\mathrm{M}_c) = 8$이고, $2 \le k \le n^2$이면 $|\lambda^\downarrow_k(\mathrm{M}_c)| \le 5\sqrt{2}$이다. 따라서 $(Z, c)$는 연결 회로망이고 두 쪽으로 갈라지지 않는다.
4. (바깥으로 나가는 전도도) $n \ge 2$이면 모든 $S \subseteq Z$에서
   $$
   \begin{aligned}
   &c(S, Z - S) \\
   &\quad \ge \frac{8 - 5\sqrt{2}}{n^2}\, |S|\,|Z - S|
   \end{aligned}
   $$
   이고
   $$
   \operatorname{h}(Z, c) \ge \frac{8 - 5\sqrt{2}}{2} > \frac{2}{5}
   $$
   이다.

(2)–(4)의 상수는 $n$과 무관하다.
:::

:::english
Let $n$ be a natural number, $Z = \mathbb{Z}_n \times \mathbb{Z}_n$, and let $\varphi_1, \varphi_2, \varphi_3, \varphi_4 : Z \to Z$ be the shears whose values at $(P, Q)$ are $(P + 2Q, Q)$, $(P + 2Q + [1], Q)$, $(P, Q + 2P)$, $(P, Q + 2P + [1])$ respectively.

**Margulis–Gabber–Galil network.** For $x, y \in Z$ put
$$
\begin{aligned}
&\mathsf{mgg}_n(x, y) \\
&= |\{i \in \{1, 2, 3, 4\} : \varphi_i(x) = y\}| \\
&\quad + |\{i \in \{1, 2, 3, 4\} : \varphi_i(y) = x\}|.
\end{aligned}
$$
The pair $(Z, \mathsf{mgg}_n)$ is called the **Margulis–Gabber–Galil network**. Write $c = \mathsf{mgg}_n$. The following hold.

1. (Shape)
   - (i) $(Z, c)$ is an $8$-regular network with $n^2$ points. All conductances are non-negative integers.
   - (ii) If $x = (P, Q)$, then $c(x, y)$ is the number of places at which $y$ is written among the eight places
     $$
     \begin{aligned}
     &(P + 2Q, Q),\ (P, Q + 2P), \\
     &(P + 2Q + [1], Q), \\
     &(P, Q + 2P + [1]), \\
     &(P - 2Q, Q),\ (P, Q - 2P), \\
     &(P - 2Q - [1], Q), \\
     &(P, Q - 2P - [1]).
     \end{aligned}
     $$
   - (iii) If $n \ge 2$, then $c(x, y) \le 2$ for all $x \ne y$ in $Z$, and $c(x, x) \in \{0, 2, 4\}$ for all $x \in Z$. Since $c(([0], [0]), ([0], [0])) = 4$, there are loops.
2. (Estimate of the quadratic form) If $f \in \mathbb{R}^Z$ and $\sum_{x \in Z} f(x) = 0$, then
   $$
   |\langle \mathrm{M}_c f, f \rangle| \le 5\sqrt{2}\, \lVert f \rVert^2.
   $$
3. (Eigenvalues) If $n \ge 2$, then $\sigma(Z, c) \le 5\sqrt{2} < 8$. That is, $\lambda^\downarrow_1(\mathrm{M}_c) = 8$ and $|\lambda^\downarrow_k(\mathrm{M}_c)| \le 5\sqrt{2}$ for $2 \le k \le n^2$. Hence $(Z, c)$ is a connected network and does not split into two sides.
4. (Conductance leaving a set) If $n \ge 2$, then for every $S \subseteq Z$
   $$
   \begin{aligned}
   &c(S, Z - S) \\
   &\quad \ge \frac{8 - 5\sqrt{2}}{n^2}\, |S|\,|Z - S|
   \end{aligned}
   $$
   and
   $$
   \operatorname{h}(Z, c) \ge \frac{8 - 5\sqrt{2}}{2} > \frac{2}{5}.
   $$

The constants in (2)–(4) do not depend on $n$.
:::

## 직관

점은 $n \times n$ 바둑판의 칸이고 두 끝은 서로 이어져 있습니다. 칸 $(P, Q)$에서는 가로로 $2Q$칸 밀거나 세로로 $2P$칸 밀 수 있고, 한 칸 더 밀 수도 있으며, 이 네 가지를 거꾸로 할 수도 있습니다. 미는 거리가 서 있는 자리에 따라 달라지는 것이 핵심입니다. 가까이 모여 있던 칸들이 줄마다 다른 거리로 밀려 흩어지고, 가로와 세로를 번갈아 밀면 흩어진 것이 다시 비스듬히 늘어납니다.

이 규칙으로 이으면 같은 칸이 여덟 자리에 두 번 나오기도 하고 제자리가 나오기도 합니다. 겹친 것을 지우면 점마다 이웃의 수가 달라져 셈이 어수선해집니다. 그래서 겹친 자리를 전도도로 세어, 모든 점에서 합이 정확히 $8$이 되게 했습니다.

나머지 고윳값이 작다는 것은 합이 $0$인 함수 $f$에서 이차식 $\langle \mathrm{M}_c f, f \rangle$가 $8\lVert f \rVert^2$보다 뚜렷이 작다는 말입니다. 사상 넷과 그 역은 이차식에 같은 몫을 보태므로 이차식은 네 전단에 대한 합의 두 배이고, 그 합은 [[cosine-inequality-for-shears|전단 사상과 코사인 부등식]]이 이미 어림해 두었습니다. $\frac{5\sqrt{2}}{2}$의 두 배가 $5\sqrt{2} \approx 7.07$입니다.

합이 $0$이라는 가정은 그 부등식에 쓰입니다. 상수함수에서는 이차식이 $8\lVert f \rVert^2$이라 어림이 성립하지 않습니다. 전단 사상이 전단사라는 것은 모든 점에서 전도도의 합이 $8$이 되는 데 쓰입니다.

## 증명

:::idea
전도도를 $\varphi_i(x) = y$인 $i$와 $\varphi_i(y) = x$인 $i$로 나누어 세면 대칭은 저절로 나오고, 합이 $8$인 것은 $\varphi_i$가 전단사라는 데서 나온다. 이차식도 같은 식으로 나누면 두 부분이 같은 수이고, 그 하나가 전단 사상과 코사인 부등식의 (6)의 합이다. (3)과 (4)는 정칙 회로망의 일반 정리에 상수 $5\sqrt{2}$를 넣은 것이다.
:::

:::hint
$x$를 고정하고 $\sum_{y \in Z} c(x, y)$를 셀 때, $i$마다 $\varphi_i(x) = y$인 $y$와 $\varphi_i(y) = x$인 $y$가 각각 몇 개인지 보십시오.
:::

:::hint
$\langle \mathrm{M}_c f, f \rangle = \sum_{x} \sum_{y} c(x, y) f(x) f(y)$에서 $c$의 두 부분을 따로 더해 보십시오.
:::

:::proof
$i \in \{1, 2, 3, 4\}$와 $x, y \in Z$에 대하여 $\varphi_i(x) = y$이면 $w_i(x, y) = 1$, 아니면 $w_i(x, y) = 0$이라 하자. $c(x, y) = \sum_{i=1}^{4} \bigl(w_i(x, y) + w_i(y, x)\bigr)$이다. [[finite-fourier-transform-on-zn-squared|유한 푸리에 변환과 전단 사상]]의 (5)에 의해 $\varphi_i$는 전단사이다.

**(1).** (i) $c(x, y)$는 $0$ 이상인 정수이고 식에서 $x$와 $y$를 바꾸어도 같다. $x$를 고정하면 $\varphi_i(x) = y$인 $y$는 하나이고, $\varphi_i$가 전단사이므로 $\varphi_i(y) = x$인 $y$도 하나이다. 따라서
$$
\begin{aligned}
&\sum_{y \in Z} c(x, y) \\
&= \sum_{i=1}^{4} \Bigl( \sum_{y \in Z} w_i(x, y) + \sum_{y \in Z} w_i(y, x) \Bigr) \\
&= 4 \cdot (1 + 1) = 8
\end{aligned}
$$
이다. 합이 양수이므로 $c(x, y) > 0$인 $y$가 있고 $Z$는 유한집합이므로, $(Z, c)$는 [[weighted-network|회로망]]이고 $c_x = 8$이다. $|\mathbb{Z}_n| = n$이므로 $|Z| = n^2$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)).

(ii) $i = 1, 2, 3, 4$에 대한 $\varphi_i(x)$가 앞의 네 자리이다. $\varphi_1(y) = (P, Q)$인 $y$는 둘째 좌표가 $Q$이고 첫째 좌표가 $P - 2Q$이다. 마찬가지로 $\varphi_2(y) = x$, $\varphi_3(y) = x$, $\varphi_4(y) = x$인 $y$는 차례로 $(P - 2Q - [1], Q)$, $(P, Q - 2P)$, $(P, Q - 2P - [1])$이다. 이 넷이 뒤의 네 자리이다.

(iii) $n \ge 2$이면 $[1] \ne [0]$이므로 모든 $z \in Z$에서 $\varphi_1(z) \ne \varphi_2(z)$이고 $\varphi_3(z) \ne \varphi_4(z)$이다. 그러므로 $z, z' \in Z$이면 $\varphi_1(z) = z'$과 $\varphi_2(z) = z'$ 가운데 많아야 하나가 성립하고, $\varphi_3$과 $\varphi_4$에서도 그렇다. 이 사실을 (가)라 하자.

$x \ne y$라 하자. 두 점의 첫째 좌표가 다르면 $\varphi_3$과 $\varphi_4$는 첫째 좌표를 바꾸지 않으므로 $c(x, y)$에 보태지 않는다. (가)를 $(z, z') = (x, y)$와 $(y, x)$에 쓰면 $c(x, y) \le 1 + 1 = 2$이다. 첫째 좌표가 같으면 둘째 좌표가 다르고, $\varphi_1$과 $\varphi_2$가 둘째 좌표를 바꾸지 않으므로 같은 셈으로 $c(x, y) \le 2$이다.

$c(x, x)$는 $\varphi_i(x) = x$인 $i$의 개수의 $2$배이고, (가)에 의해 그 개수는 $2$ 이하이다. $x = ([0], [0])$이면 $\varphi_1(x) = \varphi_3(x) = x$이므로 $c(x, x) = 4$이다.

**(2).** $x = (P, Q)$에서의 값이 $\sum_{i=1}^{4} f(\varphi_i(x))$인 함수를 $h$라 하자. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (3)의 (i)과 합의 순서 바꾸기에 의해
$$
\begin{aligned}
&\langle \mathrm{M}_c f, f \rangle = \sum_{x \in Z} \sum_{y \in Z} c(x, y) f(x) f(y) \\
&= \sum_{i=1}^{4} \sum_{x \in Z} \sum_{y \in Z} w_i(x, y) f(x) f(y) \\
&\quad + \sum_{i=1}^{4} \sum_{y \in Z} \sum_{x \in Z} w_i(y, x) f(x) f(y)
\end{aligned}
$$
이다. $x$를 고정하면 $w_i(x, y) \ne 0$인 $y$는 $\varphi_i(x)$뿐이므로 첫째 합은 $\sum_{x \in Z} f(x) h(x)$이다. 둘째 합은 첫째 합에서 $x$와 $y$의 이름을 바꾼 것이므로 같은 수이다. 따라서
$$
\langle \mathrm{M}_c f, f \rangle = 2 \sum_{x \in Z} h(x) f(x)
$$
이다. $f$를 복소수 값의 함수로 보면 값의 합이 $0$이고 $\overline{f(x)} = f(x)$, $|f(x)|^2 = f(x)^2$이다. $h$는 [[cosine-inequality-for-shears|전단 사상과 코사인 부등식]]의 (6)의 함수 $h$이므로
$$
\begin{aligned}
|\langle \mathrm{M}_c f, f \rangle| &\le 2 \cdot \frac{5\sqrt{2}}{2} \sum_{x \in Z} f(x)^2 \\
&= 5\sqrt{2}\, \lVert f \rVert^2
\end{aligned}
$$
이다.

**(3).** $n \ge 2$이면 $|Z| = n^2 \ge 2$이므로 $\sigma(Z, c)$가 정해진다. [[expander-mixing-lemma|섞임 보조정리]]의 (1)의 (iii)과 위의 (2)에 의해 $\sigma(Z, c) \le 5\sqrt{2}$이고, $(5\sqrt{2})^2 = 50 < 64$이므로 $5\sqrt{2} < 8$이다. $\lambda^\downarrow_1(\mathrm{M}_c) = 8$은 같은 항목의 (1)의 (i)이고, $2 \le k \le n^2$이면 $\lambda^\downarrow_k(\mathrm{M}_c)$는 $\lambda^\downarrow_{n^2}(\mathrm{M}_c) \ge -\sigma(Z, c)$ 이상이고 $\lambda^\downarrow_2(\mathrm{M}_c) \le \sigma(Z, c)$ 이하이다. 끝 문장은 [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (4)의 (iii)이다.

**(4).** $\langle f, e_Z \rangle = 0$이면 (2)에 의해 $\langle \mathrm{M}_c f, f \rangle \le 5\sqrt{2}\, \lVert f \rVert^2$이다. [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (2)를 $d = 8$, $\sigma = 5\sqrt{2}$로 쓰면 두 부등식을 얻는다. $(5\sqrt{2})^2 = 50 < 51.84 = 7.2^2$이므로 $5\sqrt{2} < 7.2$이고 $\frac{8 - 5\sqrt{2}}{2} > \frac{0.8}{2} = \frac{2}{5}$이다.
:::

## 예시와 반례

:::example[n = 2]
$\mathbb{Z}_2$에서는 $2A = [0]$이므로 $\varphi_1$과 $\varphi_3$은 항등함수이고, $\varphi_2$는 첫째 좌표를, $\varphi_4$는 둘째 좌표를 $[1]$만큼 옮깁니다. 점마다 고리의 전도도가 $4$이고, 한 좌표만 다른 두 점 사이의 전도도는 $2$입니다. 네 점을 둥글게 이은 사이클에 전도도 $2$를 주고 고리를 붙인 모양입니다. 고윳값은 $8, 4, 4, 0$이고 $\sigma = 4$입니다.
:::

:::example[$n = 3$에서 한 점의 여덟 자리]
$x = ([1], [1])$에서 $2Q = 2P = [2]$입니다. 앞의 네 자리는 $([0], [1])$, $([1], [0])$, $([1], [1])$, $([1], [1])$이고 뒤의 네 자리는 $([2], [1])$, $([1], [2])$, $([1], [1])$, $([1], [1])$입니다. 제자리가 네 번 나오므로 $c(x, x) = 4$이고, 나머지 네 이웃과는 전도도가 $1$씩입니다. 합은 $8$입니다.
:::

:::example[몇 개의 $n$에서 셈한 고윳값]
고윳값을 컴퓨터로 어림한 값입니다. 둘째로 큰 것과 가장 작은 것을 적었습니다.

| $n$ | $\lambda^\downarrow_2(\mathrm{M}_c)$ | $\lambda^\downarrow_{n^2}(\mathrm{M}_c)$ |
|---|---|---|
| $3$ | $4.606$ | $-2.606$ |
| $10$ | $5.893$ | $-5.517$ |
| $20$ | $6.145$ | $-5.995$ |
| $30$ | $6.284$ | $-6.168$ |

모두 $5\sqrt{2} \approx 7.071$보다 작습니다. 표의 값은 증명에 쓰이지 않습니다.
:::

:::counterexample[한 칸 더 미는 두 전단을 뺀 회로망]
$\varphi_1$과 $\varphi_3$만으로 같은 식의 회로망을 만들면 모든 점에서 전도도의 합이 $4$입니다. 그런데 $([0], [0])$은 두 사상 모두에서 제자리이므로 고리만 갖고, $n \ge 2$이면 다른 점과 이어지지 않습니다. 연결 회로망이 아니어서 둘째로 큰 고윳값도 $4$입니다. $[1]$을 더하는 $\varphi_2$와 $\varphi_4$는 뺄 수 없습니다.
:::

:::counterexample[합이 0이 아닌 함수]
$f = e_Z$이면 $\mathrm{M}_c f = 8f$이므로 $\langle \mathrm{M}_c f, f \rangle = 8\lVert f \rVert^2 > 5\sqrt{2}\, \lVert f \rVert^2$입니다. (2)에서 $\sum_{x \in Z} f(x) = 0$이라는 가정을 뺄 수 없습니다.
:::

## 역사와 맥락

형식 증명 *Expander Graphs* 의 머리말에 따르면, 이 구성은 마굴리스가 들여온 그래프를 고친 것입니다. 마굴리스는 고윳값의 틈이 있다는 것을 비구성적으로 증명했고, 뒤에 가버와 갈릴이 그래프를 고쳐 틈을 구체적인 수로 어림했으며, 짐보와 마루오카가 푸리에 해석으로 증명을 다듬었습니다. 형식 증명은 그 증명을 더 간단하게 만든 것을 따른다고 합니다.

## 확인 질문

:::check[$n = 1$이면 (1)과 (2)는 무엇을 말하는가?]
$Z$는 점 하나이고 $\varphi_i$는 모두 항등함수이므로 전도도는 고리 하나의 $8$입니다. (1)의 (i)이 성립합니다. $[1] = [0]$이라 (iii)의 논증은 쓸 수 없고 실제로 $c(x, x) = 8$입니다. 값의 합이 $0$인 함수는 영함수뿐이므로 (2)는 $0 \le 0$입니다.
:::

:::check[$n = 10$일 때 점 $50$개를 어떻게 고르든, 그 바깥으로 나가는 전도도의 합은 얼마 이상인가?]
$n^2 = 100$이므로 (4)의 첫 부등식에서 $\frac{(8 - 5\sqrt{2}) \cdot 50 \cdot 50}{100} = 25(8 - 5\sqrt{2}) > 23$입니다. 전도도는 정수이므로 $24$ 이상입니다. $25(8 - 5\sqrt{2}) \approx 23.2$입니다.
:::
