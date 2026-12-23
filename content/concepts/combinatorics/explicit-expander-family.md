---
title: 식으로 주어진 확장 그래프족
title_en: An Explicit Expander Family
aliases: [명시적 확장 그래프족, 마굴리스–가버–갈릴 확장 그래프족, 확장 그래프의 구성, explicit expander family, explicit expander graphs, explicit construction of expanders]
kind: corollary
field: combinatorics
msc: ["05C48", "05C81"]
level: undergrad
summary: 마굴리스–가버–갈릴 회로망에서 고리와 겹침을 지우면, 꼭짓점이 n²개이고 차수가 8 이하이며 절반 이하의 어느 집합 S에서도 |S|/5개 이상의 변이 바깥으로 나가는 그래프가 된다. n = 2, 3, …에서 이 그래프들이 확장 그래프족을 이룬다는 것과, 그 위의 무작위 걷기와 지름의 어림을 증명한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, integers-modulo-n, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, weighted-network, path-space-of-a-network, symmetric-weight-operators, spectrum-closed-walks-and-diameter, expander-mixing-lemma, consequences-of-mixing-lemma, convergence-rate-of-walks-from-eigenvalues, edge-expansion-constant, expander-family, finite-fourier-transform-on-zn-squared, margulis-gabber-galil-expander]
proof: full
sources:
  - ref: afp-expander-graphs
    loc: "mgg_graph, Expander_Graphs_MGG.thy:26–31; mgg_numerical_radius, Expander_Graphs_MGG.thy:1249–1256; Λ_e 의 정의, Expander_Graphs_Definition.thy:707–708"
    checked: original
    note: "출처는 8-정칙 다중그래프에서 고윳값의 어림을 증명한다. 이 항목은 그 어림에서 고리와 겹친 변을 지운 그래프의 확장을 끌어낸다. 회로망의 전도도가 서로 다른 두 점 사이에서 2 이하라는 것을 써서 변의 개수의 상수를 (8 − 5√2)/4 로 얻는다."
  - ref: nica-spectral-graph-theory
    loc: "2절 Invariants 의 Isoperimetric number 의 Example 2.8, p.12, Exercise 2.9 와 Exercise 2.11 뒤의 문단, p.13; 12절 Spectral bounds 의 Isoperimetric constant, p.87 의 마지막 문단들과 Notes, p.88; Exercise 12.23, p.91"
    checked: original
    note: "p.13 과 p.87 이 확장 그래프족의 정의이고, p.88 의 Notes 는 확장 그래프족을 얻기가 쉽지 않다고 적으며 식으로 준 초기의 구성 둘을 든다. 출처의 정의는 d-정칙 그래프의 열에 대한 것이고, 이 항목의 그래프는 차수가 8 이하일 뿐 정칙이 아닐 수 있다. (5)의 지름의 어림은 Exercise 12.23 의 비이분 그래프 쪽과 같은 방법이다. 반례 '미는 거리를 1로 고정한 이웃'의 그래프는 사이클 둘의 곱 C_n × C_n 이고, 그 어림 2/m 은 Example 2.8 의 β(X × Y) ≤ min{β(X), β(Y)} 에 Exercise 2.9 의 β(C_n) = 2/⌊n/2⌋ 를 넣은 것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$Z = \mathbb{Z}_n \times \mathbb{Z}_n$과 회로망 $(Z, \mathsf{mgg}_n)$은 [[margulis-gabber-galil-expander|마굴리스–가버–갈릴 회로망]]의 것이고, 확장 그래프족과 확장 회로망족은 [[expander-family|확장 그래프족]]의 것이다. 회로망에서 만든 그래프 $G_c$는 [[weighted-network|회로망과 전도도]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 지름 $\operatorname{diam}(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\operatorname{h}(V, a)$는 [[edge-expansion-constant|변 확장 상수]], 전이확률과 $k$걸음 뒤에 $y$에 있을 확률 $p_k(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다.

$n \ge 2$가 정수이고 $c = \mathsf{mgg}_n$이라 하자. 회로망 $(Z, c)$에서 만든 그래프 $G_c$를 $\mathsf{Mg}_n$으로 쓴다. 곧 꼭짓점 집합이 $Z$이고, 서로 다른 $x = (P, Q)$와 $y$가 인접한 것은 정확히 $y$가
$$
\begin{aligned}
&(P \pm 2Q,\ Q), \\
&(P \pm (2Q + [1]),\ Q), \\
&(P,\ Q \pm 2P), \\
&(P,\ Q \pm (2P + [1]))
\end{aligned}
$$
여덟 자리 가운데 하나일 때이다. 다음이 성립한다.

1. (모양) $\mathsf{Mg}_n$은 꼭짓점이 $n^2$개인 연결 그래프이고 모든 꼭짓점의 차수는 $2$ 이상 $8$ 이하이다.
2. (퍼짐) $S \subseteq Z$이고 $2|S| \le n^2$이라 하자.
   - (i) $S$와 $Z - S$를 잇는 $\mathsf{Mg}_n$의 변은
     $$
     \frac{8 - 5\sqrt{2}}{4}\, |S| \ge \frac{|S|}{5}
     $$
     개 이상이다.
   - (ii) $Z - S$의 꼭짓점 가운데 $S$의 꼭짓점과 인접한 것은
     $$
     \frac{8 - 5\sqrt{2}}{16}\, |S| \ge \frac{|S|}{18}
     $$
     개 이상이다.
3. (확장 그래프족) $j$번째 항이 $\mathsf{Mg}_{j + 1}$인 그래프의 열은 확장 그래프족이고, 상수를 $D = 8$, $\varepsilon = \frac{8 - 5\sqrt{2}}{4}$로 잡을 수 있다. $j$번째 항이 $\mathsf{mgg}_{j + 1}$의 회로망인 열은 확장 회로망족이고, 상수를 $D = 8$, $\delta = 1$, $\varepsilon = \frac{8 - 5\sqrt{2}}{2}$로 잡을 수 있다.
4. (무작위 걷기) 회로망 $(Z, c)$ 위의 걷기에서 모든 $x, y \in Z$와 $0$ 이상인 모든 정수 $k$에 대하여
   $$
   \Bigl| p_k(x, y) - \frac{1}{n^2} \Bigr| \le \Bigl(\frac{5\sqrt{2}}{8}\Bigr)^k
   $$
   이다. 이 걷기는 걸음마다 위의 여덟 자리에서 하나를 똑같은 확률로 골라 옮겨 간다. 제자리가 뽑히면 머문다.
5. (지름) $k$가 $0$ 이상인 정수이고 $\bigl(\frac{8}{5\sqrt{2}}\bigr)^k > n^2 - 1$이면 $\operatorname{diam}(\mathsf{Mg}_n) \le k$이다.
:::

:::english
Let $n \ge 2$ be an integer and $c = \mathsf{mgg}_n$. Write $\mathsf{Mg}_n$ for the graph $G_c$ obtained from the network $(Z, c)$. Its vertex set is $Z = \mathbb{Z}_n \times \mathbb{Z}_n$, and distinct $x = (P, Q)$ and $y$ are adjacent if and only if $y$ is one of the eight places
$$
\begin{aligned}
&(P \pm 2Q,\ Q), \\
&(P \pm (2Q + [1]),\ Q), \\
&(P,\ Q \pm 2P), \\
&(P,\ Q \pm (2P + [1])).
\end{aligned}
$$
The following hold.

1. (Shape) $\mathsf{Mg}_n$ is a connected graph with $n^2$ vertices, and every degree is at least $2$ and at most $8$.
2. (Expansion) Let $S \subseteq Z$ and $2|S| \le n^2$.
   - (i) The number of edges of $\mathsf{Mg}_n$ joining $S$ to $Z - S$ is at least
     $$
     \frac{8 - 5\sqrt{2}}{4}\, |S| \ge \frac{|S|}{5}.
     $$
   - (ii) The number of vertices of $Z - S$ adjacent to a vertex of $S$ is at least
     $$
     \frac{8 - 5\sqrt{2}}{16}\, |S| \ge \frac{|S|}{18}.
     $$
3. (Expander family) The sequence of graphs whose $j$th term is $\mathsf{Mg}_{j + 1}$ is an expander family, with constants $D = 8$ and $\varepsilon = \frac{8 - 5\sqrt{2}}{4}$. The sequence whose $j$th term is the network of $\mathsf{mgg}_{j + 1}$ is an expander family of networks, with constants $D = 8$, $\delta = 1$ and $\varepsilon = \frac{8 - 5\sqrt{2}}{2}$.
4. (Random walk) For the walk on the network $(Z, c)$, all $x, y \in Z$ and every integer $k \ge 0$,
   $$
   \Bigl| p_k(x, y) - \frac{1}{n^2} \Bigr| \le \Bigl(\frac{5\sqrt{2}}{8}\Bigr)^k.
   $$
   At each step this walk chooses one of the eight places above with equal probability and moves there; if the chosen place is the present point, it stays.
5. (Diameter) If $k \ge 0$ is an integer and $\bigl(\frac{8}{5\sqrt{2}}\bigr)^k > n^2 - 1$, then $\operatorname{diam}(\mathsf{Mg}_n) \le k$.
:::

## 직관

확장 그래프족은 정의만 보면 있을지 의심스럽습니다. 차수가 정해져 있으니 꼭짓점이 많아질수록 약한 목이 어딘가에 생길 것 같습니다. 이 항목은 확장 그래프족을 하나 실제로 내놓습니다. 꼭짓점의 이름만 알면 이웃을 덧셈 몇 번으로 적을 수 있으므로, 그래프 전체를 적어 두지 않고도 그 위를 걸을 수 있습니다.

회로망을 그래프로 바꿀 때 잃는 것이 있습니다. 전도도가 $2$인 자리도 변 하나로 세기 때문입니다. 그러나 [[margulis-gabber-galil-expander|마굴리스–가버–갈릴 회로망]]에서 서로 다른 두 점 사이의 전도도는 $2$를 넘지 않으므로 많아야 절반을 잃습니다. 그래서 회로망의 상수 $\frac{8 - 5\sqrt{2}}{2}$가 그래프에서는 $\frac{8 - 5\sqrt{2}}{4}$이 됩니다. 고리는 집합의 안팎을 잇지 않으므로 지워도 확장에 영향이 없습니다.

걷기에서는 고리와 겹침을 지우지 않는 편이 낫습니다. 회로망 위의 걷기는 여덟 자리 가운데 하나를 똑같이 고르므로 오래 걸으면 모든 점의 확률이 같아지고, 머무를 수 있어 두 쪽을 번갈아 오가는 일도 없습니다. 걸음 수에 대한 어림이 $n$과 무관한 수 $\frac{5\sqrt{2}}{8} \approx 0.884$의 거듭제곱이라는 것이 확장의 쓸모입니다.

이 열의 꼭짓점의 개수는 $4, 9, 16, \dots$처럼 제곱수뿐입니다. 확장 그래프족의 정의는 크기가 유계가 아닐 것만 요구하므로 이것으로 충분합니다. 다른 크기에 대해서는 이 항목이 말하는 것이 없습니다.

## 증명

:::idea
전도도가 서로 다른 두 점 사이에서 $2$ 이하라는 것을 변 확장 상수의 (4)에 넣어 회로망의 확장을 그래프로 옮긴다. 바깥 꼭짓점의 개수는 회로망에서 바로 센다. 걷기와 지름은 $\sigma(Z, c) \le 5\sqrt{2}$를 정칙 회로망의 두 정리에 넣은 것이다.
:::

:::hint
$x \ne y$일 때 $c(x, y)$와 $a^{\mathsf{Mg}_n}(x, y)$를 견주어 보십시오.
:::

:::proof
[[margulis-gabber-galil-expander|마굴리스–가버–갈릴 회로망]]을 (회로망), [[edge-expansion-constant|변 확장 상수]]를 (변 확장)이라 줄여 부른다. $G = \mathsf{Mg}_n$, $\sigma = \sigma(Z, c)$라 하자. (회로망)의 (3)에 의해 $\sigma \le 5\sqrt{2}$이다.

인접의 뜻이 진술의 여덟 자리와 같은 것은, $x \ne y$일 때 $x$와 $y$가 $G$에서 인접한 것이 정확히 $c(x, y) > 0$일 때이고([[weighted-network|회로망과 전도도]]의 (5)의 (ii)) (회로망)의 (1)의 (ii)가 성립하기 때문이다.

**(1).** 꼭짓점의 개수는 (회로망)의 (1)의 (i)이다. (회로망)의 (3)에 의해 $(Z, c)$는 연결 회로망이므로 회로망과 전도도의 (5)의 (ii)에 의해 $G$는 연결 그래프이다.

$x \in Z$의 차수를 $m$이라 하자. $x$와 인접하는 $m$개의 점 $y$에서 $c(x, y)$는 양의 정수이고 (회로망)의 (1)의 (iii)에 의해 $2$ 이하이다. 따라서
$$
m \le c_x - c(x, x) \le 2m
$$
이다. $c_x = 8$이고 $0 \le c(x, x) \le 4$이므로 $m \le 8$이고 $2m \ge 4$이다.

**(2).** (회로망)의 (4)에 의해 $\operatorname{h}(Z, c) \ge \frac{8 - 5\sqrt{2}}{2}$이다.

(i) $x \ne y$이면 $c(x, y) \le 2 a^G(x, y)$이다. 인접하지 않으면 양변이 $0$이고, 인접하면 $c(x, y) \le 2$이다. (변 확장)의 (4)에 의해 $\operatorname{h}(Z, c) \le 2 \operatorname{h}(Z, a^G)$이므로
$$
\operatorname{h}(Z, a^G) \ge \frac{8 - 5\sqrt{2}}{4}
$$
이다. (변 확장)의 (1)과 (5)에 의해 $S$와 $Z - S$를 잇는 변은 $\operatorname{h}(Z, a^G)\,|S|$개 이상이다. (회로망)의 (4)의 $\frac{8 - 5\sqrt{2}}{2} > \frac{2}{5}$에서 $\frac{8 - 5\sqrt{2}}{4} > \frac{1}{5}$이다.

(ii) $N$을 $S$의 꼭짓점과 인접하는 $Z - S$의 꼭짓점 전체의 집합이라 하면, $N$은 $c(x, y) > 0$인 $x \in S$가 있는 $y \in Z - S$ 전체의 집합이다. $c_x = 8$이므로 (변 확장)의 (7)에 의해 $8|N| \ge \operatorname{h}(Z, c)\,|S| \ge \frac{8 - 5\sqrt{2}}{2} |S|$이다. $(45\sqrt{2})^2 = 4050 < 4096 = 64^2$이므로 $45\sqrt{2} < 64$이고, 따라서 $18(8 - 5\sqrt{2}) = 144 - 90\sqrt{2} > 16$이다. 곧 $\frac{8 - 5\sqrt{2}}{16} > \frac{1}{18}$이다.

**(3).** 꼭짓점의 개수 $(j + 1)^2$은 유계가 아니다. 그래프의 두 조건은 (1)과, (2)의 (i)의 증명에서 얻은 $\operatorname{h}(Z, a^G)$의 어림이다. 회로망에서는 $c_x = 8$이고, 양수인 전도도는 정수이므로 $1$ 이상이며, $\operatorname{h}(Z, c) \ge \frac{8 - 5\sqrt{2}}{2}$이다.

**(4).** $(Z, c)$는 점이 $n^2 \ge 2$개인 $8$-정칙 회로망이므로 [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (2)에 의해
$$
\begin{aligned}
\Bigl| p_k(x, y) - \frac{1}{n^2} \Bigr| &\le \Bigl(1 - \frac{1}{n^2}\Bigr) \Bigl(\frac{\sigma}{8}\Bigr)^k \\
&\le \Bigl(\frac{5\sqrt{2}}{8}\Bigr)^k
\end{aligned}
$$
이다. $x$에서 $y$로 가는 전이확률은 $\frac{c(x, y)}{8}$이고, (회로망)의 (1)의 (ii)에 의해 $c(x, y)$는 여덟 자리 가운데 $y$가 적힌 자리의 개수이다.

**(5).** $x, y \in Z$라 하자. 가정의 양변에 $(5\sqrt{2})^k > 0$을 곱하면 $8^k > (n^2 - 1)(5\sqrt{2})^k \ge (n^2 - 1)\sigma^k$이다. [[consequences-of-mixing-lemma|섞임 보조정리의 따름]]의 (3)의 (i)에 의해 $(Z, c)$에 $x$에서 $y$로 가는 $k$걸음 경로가 있다. 회로망과 전도도의 (2)의 (ii)에 의해 $x$에서 $y$로 가는 $k'$걸음 단순 경로가 있고 $k' \le k$이다. 같은 항목의 (5)의 (ii)에 의해 이것은 $G$에서 $x$에서 $y$로 가는 길이 $k'$인 경로이므로 $\operatorname{dist}_G(x, y) \le k$이다.
:::

## 예시와 반례

:::example[n = 2와 n = 3]
$\mathsf{Mg}_2$는 네 꼭짓점을 둥글게 이은 사이클입니다. 모든 차수가 $2$이고 변 확장 상수는 $1$입니다. $\mathsf{Mg}_3$에서는 모든 꼭짓점의 차수가 $4$입니다. 예를 들어 $([0], [0])$의 이웃은 $([1], [0])$, $([2], [0])$, $([0], [1])$, $([0], [2])$이고, $([0], [2])$의 이웃은 $([1], [2])$, $([2], [2])$, $([0], [0])$, $([0], [1])$입니다. 두 그래프의 확장은 (2)가 보장하는 $0.232\dots$보다 훨씬 큽니다. 상수는 모든 $n$에 한꺼번에 통하도록 잡은 것입니다.
:::

:::example[꼭짓점이 만 개일 때]
$n = 100$이면 $\mathsf{Mg}_{100}$의 꼭짓점은 $10000$개입니다. 그 가운데 $5000$개를 어떻게 고르든 바깥으로 나가는 변이 $1000$개 이상입니다. $(5\sqrt{2}/8)^{100} < 5 \cdot 10^{-6}$이므로, 회로망 위에서 $100$걸음을 걸으면 어디에서 출발했든 어느 꼭짓점에 있을 확률도 $\frac{1}{10000}$과의 차이가 $0.000005$보다 작습니다. (5)에서는 $k = 75$로 충분하므로 지름은 $75$ 이하입니다.
:::

:::counterexample[미는 거리를 1로 고정한 이웃]
같은 꼭짓점에서 $(P, Q)$를 $(P + [1], Q)$, $(P - [1], Q)$, $(P, Q + [1])$, $(P, Q - [1])$과 이은 그래프도 차수가 $4$ 이하이고 연결 그래프입니다. $n \ge 3$이고 $m = \lfloor n/2 \rfloor$일 때 첫째 좌표가 $[0], \dots, [m - 1]$인 꼭짓점 전체를 $S$라 하면 $|S| = mn$이고, 바깥으로 나가는 변은 첫째 좌표가 $[m - 1]$과 $[m]$인 꼭짓점 사이와 $[0]$과 $[-1]$인 꼭짓점 사이에 $n$개씩, 모두 $2n$개입니다. 변 확장 상수가 $\frac{2}{m}$ 이하이므로 $n$이 커지면 $0$에 가까워지고, 이 그래프들의 열은 확장 그래프족이 아닙니다. 미는 거리가 자리에 따라 달라지는 것이 중요합니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $2|S| \le n^2$이라는 조건을 빼면 어떻게 되는가?]
$S = Z$이면 바깥으로 나가는 변이 없으므로 성립하지 않습니다. 절반이 넘는 $S$에서는 $Z - S$에 (2)를 써서 $|S|$ 자리에 $|Z - S|$를 넣은 부등식을 얻습니다. $S$와 $Z - S$를 잇는 변은 두 쪽에서 같은 것이기 때문입니다.
:::

:::check[$\mathsf{Mg}_n$은 $8$-정칙 그래프인가?]
그렇지 않습니다. 점 $([0], [0])$에서는 여덟 자리 가운데 네 자리가 제자리이고 나머지가 $([1], [0])$, $([-1], [0])$, $([0], [1])$, $([0], [-1])$이므로 차수가 $4$ 이하입니다. 회로망 $(Z, \mathsf{mgg}_n)$은 고리와 겹침을 세므로 $8$-정칙입니다. 고윳값의 정리는 회로망에 쓰고, 그래프에 대한 결론은 (2)처럼 옮겨 적은 것입니다.
:::

:::check[$n = 10$이면 (5)는 지름이 얼마 이하라고 하는가?]
$\frac{8}{5\sqrt{2}} = \frac{4\sqrt{2}}{5} \approx 1.131$이고 $n^2 - 1 = 99$입니다. $k = 37$이면 거듭제곱이 약 $96.2$이고 $k = 38$이면 약 $108.9$이므로 지름은 $38$ 이하입니다. 컴퓨터로 세어 보면 실제 지름은 $5$입니다. 고윳값으로 얻는 어림은 여기서 느슨합니다.
:::
