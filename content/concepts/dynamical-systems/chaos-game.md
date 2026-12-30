---
title: 카오스 게임
title_en: The Chaos Game
aliases: [카오스 게임, 무작위 반복, 끌개를 그리는 방법, chaos game, random iteration algorithm, disjunctive sequence]
kind: theorem
field: dynamical-systems
msc: ["28A80", "37B10", "60G10"]
level: undergrad
summary: 한 점에서 출발해 축소 사상을 하나씩 적용한 점들의 수열을 본다. 사상의 번호의 열에 모든 낱말이 나오면 이 점들이 끌개에 한없이 가까워지면서 끌개를 빠짐없이 채운다는 것과, 번호를 무작위로 정하면 거의 언제나 그렇다는 것을 증명한다.
requires: [iterated-function-system, attractor-of-an-iterated-function-system, space-of-infinite-sequences-of-letters, shift-map, hausdorff-distance, stationary-measure-on-sequences, address-map, geometric-sequence-limit, closure-in-a-metric-space, distance-to-a-set, extreme-value-theorem-for-compact-spaces, compact-space, compact-metric-closed-and-bounded, bernoulli-shift-is-mixing, null-sets-for-a-set-algebra]
proof: full
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 5.1 (p.18), Example 5.2 와 그 뒤의 두 문단 (p.18–19), Theorem 5.3 (p.19), Theorem 5.5 와 그 증명 (p.19–20)"
    checked: original
    note: "Definition 5.1 은 모든 낱말이 나오는 열을 disjunctive 라 부른다. Theorem 5.5 는 이보다 넓은 축소 조건에서, 그런 열이 움직이는 점의 꼬리의 폐포들의 교집합이 끌개라는 것이다. (1)의 둘째 결론이 이것이다. 출발점을 끌개의 점으로 바꾸고 주소를 거꾸로 읽는 증명의 방법은 출처와 같다. (1)의 (i)과 (iii)은 Theorem 5.5 의 진술에 더한 것이다. Theorem 5.3 은 서로 독립이 아니어도 되는 확률 과정에서 거의 언제나 모든 낱말이 나온다는 것이고, (3)은 글자를 독립으로 고르는 경우이다. 그 앞의 문단은 모든 낱말이 나오지는 않는 열 전체가 베르누이 측도로 영집합이라고 증명 없이 적고, 이것이 (3)의 앞의 결론이다. Example 5.2 는 낱말을 길이와 사전식 차례로 이어 붙인 열이고, (2)의 열은 이동 사상의 항목이 준 다른 열이다."
  - ref: barnsley-vince-chaos-game
    loc: "Definition 3 (p.9–10), Theorem 3 과 그 증명 (p.10–13)"
    checked: original
    note: "Theorem 3 은 닫힌 공이 콤팩트인 공간의 연속 사상들로 된, 끌개를 갖는 계에서 출발점이 끌개로 끌려가는 열린집합에 있을 때, 사상을 고르는 확률이 단계마다 달라도 일정한 양수 이상이면 거의 언제나 점들의 꼬리의 폐포가 하우스도르프 거리로 끌개에 수렴한다는 것이다. (3)과 (1)의 셋째 결론을 합친 것은 글자를 같은 분포로 독립으로 고르고 사상이 모두 축소 사상인 경우이고, 그 대신 공간은 완비이기만 하면 된다. 증명의 방법은 다르다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 [[iterated-function-system|축소사상계]]이고, $K$는 그 [[attractor-of-an-iterated-function-system|끌개]]이다. $S = \{1, \dots, N\}$이고, 무한 열의 공간 $S^{\mathbb{N}}$과 $[u]$는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]], $\operatorname{shift}$는 [[shift-map|이동 사상]]의 것이다. $\mathscr{K}(X)$와 $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]]의 것이다.

$x \in S^{\mathbb{N}}$과 $z_0 \in X$에 대하여
$$
z_n = f_{x_n}(z_{n-1}) \qquad (n = 1, 2, 3, \dots)
$$
로 정하고, $0$ 이상인 정수 $m$에 대하여 $Z_m = \{z_n : n \ge m\}$으로 둔다. 길이 $l$인 낱말 $u$가 $x$에 **나온다**는 것은 $x_{k+1} \cdots x_{k+l} = u$, 곧 $\operatorname{shift}^k(x) \in [u]$인 정수 $k \ge 0$이 있다는 뜻이다.

1. (모든 낱말이 나오는 열) $x$에 모든 낱말이 나온다고 하자. 그러면 모든 낱말이 끝없이 자주 나온다. 곧 모든 낱말 $u$와 자연수 $M$에 대하여 $\operatorname{shift}^k(x) \in [u]$인 정수 $k \ge M$이 있다. 또 모든 $z_0 \in X$에서 다음이 성립한다.
   - (i) $0$ 이상인 모든 정수 $m$에서 $\overline{Z_m} = K \cup Z_m$이고, 이것은 콤팩트 집합이다.
   - (ii) $\bigcap_{m=0}^{\infty} \overline{Z_m} = K$이다.
   - (iii) $m$이 커질 때 $\operatorname{hdist}(\overline{Z_m}, K)$는 $0$으로 수렴한다.
2. (그런 열의 예) 모든 낱말이 나오는 $x \in S^{\mathbb{N}}$이 있다. 이동 사상 항목의 (7)의 열 $s^*$가 그렇다.
3. (무작위로 정한 열) $\rho : S \to \mathbb{R}$의 값이 모두 양수이고 그 합이 $1$이라 하자. $\mu_\rho$를 $\rho$의 [[stationary-measure-on-sequences|베르누이 확률]]이라 하면, $\mu_\rho$-거의 모든 $x$에 모든 낱말이 나온다. 따라서 $\mu_\rho$-거의 모든 $x$에서, 모든 $z_0 \in X$에 대하여 (1)의 (i)–(iii)이 성립한다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$, and $K$ is its attractor. $S = \{1, \dots, N\}$; the space $S^{\mathbb{N}}$ of infinite sequences and the sets $[u]$ are as in the entry on the space of infinite sequences of finitely many letters, and $\operatorname{shift}$ is as in the entry on the shift map. $\mathscr{K}(X)$ and $\operatorname{hdist}$ are as in the entry on the Hausdorff distance.

For $x \in S^{\mathbb{N}}$ and $z_0 \in X$ define
$$
z_n = f_{x_n}(z_{n-1}) \qquad (n = 1, 2, 3, \dots),
$$
and for an integer $m \ge 0$ put $Z_m = \{z_n : n \ge m\}$. A word $u$ of length $l$ **occurs** in $x$ if there is an integer $k \ge 0$ with $x_{k+1} \cdots x_{k+l} = u$, that is, $\operatorname{shift}^k(x) \in [u]$.

1. (Sequences in which every word occurs) Suppose every word occurs in $x$. Then every word occurs infinitely often: for every word $u$ and natural number $M$ there is an integer $k \ge M$ with $\operatorname{shift}^k(x) \in [u]$. Moreover, for every $z_0 \in X$ the following hold.
   - (i) For every integer $m \ge 0$, $\overline{Z_m} = K \cup Z_m$, and this is a compact set.
   - (ii) $\bigcap_{m=0}^{\infty} \overline{Z_m} = K$.
   - (iii) $\operatorname{hdist}(\overline{Z_m}, K)$ converges to $0$ as $m$ grows.
2. (An example of such a sequence) There is $x \in S^{\mathbb{N}}$ in which every word occurs. The sequence $s^*$ of item (7) of the entry on the shift map is one.
3. (Sequences chosen at random) Let all values of $\rho : S \to \mathbb{R}$ be positive with sum $1$, and let $\mu_\rho$ be the Bernoulli probability of $\rho$. Then for $\mu_\rho$-almost every $x$, every word occurs in $x$. Hence for $\mu_\rho$-almost every $x$, (i)–(iii) of (1) hold for every $z_0 \in X$.
:::

## 직관

끌개를 그리는 가장 간단한 방법은 점 하나를 계속 옮기는 것입니다. 아무 점에서나 시작해 주사위를 던지고, 나온 번호의 사상으로 점을 옮겨 찍습니다. 이 일을 되풀이하면 점들이 끌개의 모양을 드러냅니다.

두 가지가 함께 일어납니다. 첫째, 점은 끌개로 끌려갑니다. 끌개 위의 점을 같은 차례로 함께 옮기면 그 점은 끌개를 벗어나지 않고, 두 점 사이의 거리는 한 번마다 $c$배 이하로 줄기 때문입니다. 둘째, 점은 끌개의 모든 곳을 찾아갑니다. 끌개의 작은 조각 하나는 낱말 $u$로 정해지고, 최근에 적용한 사상들이 나중 것부터 차례로 $u$이면 점은 그 조각 가까이에 있습니다. 그래서 $u$를 거꾸로 적은 낱말이 번호의 열에 나올 때마다 점이 그 조각을 찾아갑니다.

거꾸로 읽는다는 데에 주의해야 합니다. $z_n$은 $f_{x_n} \circ \dots \circ f_{x_1}$을 적용한 점이므로, 주소의 첫 글자는 가장 최근의 번호 $x_n$입니다. 모든 낱말이 나온다고 가정하면 거꾸로 적은 낱말도 모두 나오므로 결과에는 차이가 없습니다.

무작위라는 것은 모든 낱말이 나오게 하는 편한 방법일 뿐입니다. (2)의 열처럼 미리 정해 둔 열로도 같은 그림을 얻습니다. 반대로 번호가 규칙적으로 되풀이되면 끌개의 일부만 찾아가는 일이 생깁니다.

## 증명

:::idea
$z_0$을 끌개의 점 $w_0$으로 바꾸어 함께 움직이면 두 점은 한없이 가까워지고, 바꾼 점의 주소는 지나온 번호를 거꾸로 적은 낱말로 시작한다. 끌개의 점 $\operatorname{adr}(y)$ 가까이에 가려면 $y$의 앞부분을 거꾸로 적은 낱말이 열에 나오기를 기다리면 된다. 폐포가 $K \cup Z_m$보다 커지지 않는다는 것은 $K$에서 떨어진 곳에 유한 개의 항만 있다는 것에서 나온다.
:::

:::hint
$w_0 = \operatorname{adr}(t)$이고 $w_n = f_{x_n}(w_{n-1})$이면 $w_n$은 어떤 열의 점인가?
:::

:::hint
낱말 $v$를 길이가 $M$인 아무 낱말이라 하자. 낱말 $vu$가 $x$에 나오면 $u$는 어디쯤에 나오는가?
:::

:::proof
$c$와 $f_u$는 [[iterated-function-system]]의 것, $\operatorname{adr}$는 [[address-map|주소 사상]]의 것이다. $0 \le c < 1$이므로 [[geometric-sequence-limit]]의 (1)에 의해 $c^n$은 $0$으로 수렴한다.

**끝없이 자주 나온다는 것.** $u$가 낱말이고 $M$이 자연수라 하자. 글자 $1$을 $M$번 이은 낱말을 $v$라 하면 $vu$가 $x$에 나오므로 $\operatorname{shift}^k(x) \in [vu]$인 $k \ge 0$이 있다. 이때 $\operatorname{shift}^{k+M}(x) \in [u]$이고 $k + M \ge M$이다.

**끌개의 점과 견주기.** 열 $t \in S^{\mathbb{N}}$을 모든 글자가 $1$인 열로 두고 $w_0 = \operatorname{adr}(t) \in K$, $w_n = f_{x_n}(w_{n-1})$이라 하자. [[address-map]]의 (2)를 $n$번 쓰면
$$
w_n = \operatorname{adr}(x_n x_{n-1} \cdots x_1 t) \in K
$$
이다. $\delta = d(z_0, w_0)$이라 하면 모든 $f_i$가 $c$-립시츠이므로 귀납법으로
$$
d(z_n, w_n) \le c^n \delta
$$
이다. 따라서 $\operatorname{dist}(z_n, K) \le c^n \delta$이다. 이것은 $x$에 관한 가정 없이 성립한다.

**1의 (i).** *$K \subseteq \overline{Z_m}$이다.* $p = \operatorname{adr}(y) \in K$이고 $\varepsilon > 0$이라 하자. $a \in X$를 하나 잡고 주소 사상 항목의 (3)의 $a$에 대한 수 $\dfrac{2 D_a}{1 - c}$를 $H$라 하자. $c^j (\delta + H) < \varepsilon$인 자연수 $j$를 잡는다. 낱말 $y_j y_{j-1} \cdots y_1$이 $x$에 끝없이 자주 나오므로 $k \ge m$이고 $x_{k+1} \cdots x_{k+j} = y_j \cdots y_1$인 $k$가 있다. $n = k + j$라 하면 $x_n x_{n-1} \cdots x_{k+1} = y_1 y_2 \cdots y_j$이므로 $w_n$은 처음 $j$글자가 $y$와 같은 열의 점이고, $d(w_n, p) \le c^j H$이다. $n \ge j$이므로 $c^n \le c^j$이고
$$
\begin{aligned}
d(z_n, p) &\le d(z_n, w_n) + d(w_n, p) \\
&\le c^j \delta + c^j H < \varepsilon
\end{aligned}
$$
이다. $n \ge m$이므로 $z_n \in Z_m$이고, [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $p \in \overline{Z_m}$이다.

*$K$를 포함하는 열린집합에는 유한 개를 뺀 모든 $z_n$이 든다.* $V$가 $K \subseteq V$인 열린집합이라 하자. $V = X$이면 분명하다. $V \ne X$이면 $F = X - V$는 공집합이 아닌 닫힌집합이고 $K$와 만나지 않으므로, [[distance-to-a-set]]의 (3), (5)와 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)에 의해 $\operatorname{dist}(p, F)$의 $p \in K$에서의 최솟값 $\eta$는 양수이다. $c^n \delta < \eta$이면 $d(z_n, w_n) < \eta \le \operatorname{dist}(w_n, F)$이므로 $z_n \notin F$, 곧 $z_n \in V$이다. 이런 $n$이 아닌 $n$은 유한 개이다.

*$K \cup Z_m$은 콤팩트이다.* 열린집합들의 집합족 $\mathcal{V}$가 $K \cup Z_m$을 덮는다고 하자. $K$가 콤팩트이므로 $K \subseteq V_1 \cup \dots \cup V_r$인 $V_1, \dots, V_r \in \mathcal{V}$가 있고, 이 합집합은 열린집합이므로 유한 개를 뺀 모든 $z_n$이 여기에 든다. 남은 유한 개의 점마다 그 점을 담는 $\mathcal{V}$의 원소가 있으므로, $\mathcal{V}$의 유한 개로 $K \cup Z_m$이 덮인다. [[compact-space]]의 (3)에 의해 $K \cup Z_m$은 콤팩트이다.

콤팩트 집합은 닫힌집합이므로([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)) $\overline{Z_m} \subseteq K \cup Z_m$이다. $K \subseteq \overline{Z_m}$과 $Z_m \subseteq \overline{Z_m}$을 합치면 $\overline{Z_m} = K \cup Z_m$이다.

**1의 (ii).** (i)에 의해 $K$는 교집합에 포함된다. $p$가 교집합의 점이라 하자. 어떤 $m$에서 $p \notin Z_m$이면 (i)에 의해 $p \in K$이다. 모든 $m$에서 $p \in Z_m$이면, 자연수 $m$마다 $p = z_n$인 $n \ge m$이 있으므로 $\operatorname{dist}(p, K) \le c^n \delta \le c^m \delta$이다. 오른쪽이 $0$으로 수렴하므로 $\operatorname{dist}(p, K) = 0$이고, $K$는 닫힌집합이므로 $p \in K$이다.

**1의 (iii).** $K \subseteq \overline{Z_m}$이므로 $K$의 점에서 $\overline{Z_m}$까지의 거리는 $0$이다. $\overline{Z_m} = K \cup Z_m$의 점에서 $K$까지의 거리는 $K$의 점에서 $0$, $z_n$($n \ge m$)에서 $c^n \delta \le c^m \delta$ 이하이다. 따라서 $\operatorname{hdist}(\overline{Z_m}, K) \le c^m \delta$이고 이것은 $0$으로 수렴한다.

**2의 증명.** [[shift-map]]의 (7)에 의해 $s^*$의 궤도 $\{\operatorname{shift}^k(s^*) : k \ge 0\}$은 $S^{\mathbb{N}}$에서 조밀하다. $u$가 낱말이면 [[space-of-infinite-sequences-of-letters]]의 (3)에 의해 $[u]$는 공집합이 아닌 열린집합이므로 조밀한 집합과 만난다. 곧 $\operatorname{shift}^k(s^*) \in [u]$인 $k \ge 0$이 있다.

**3의 증명.** [[bernoulli-shift-is-mixing|베르누이 시프트는 섞임]]의 (3)에 의해 $\mu_\rho$-거의 모든 $x$에서, 모든 낱말 $u$에 대하여 $0 \le k < n$이고 $\operatorname{shift}^k(x) \in [u]$인 $k$의 개수를 $n$으로 나눈 것이 $p_\rho(u)$로 수렴한다. $p_\rho(u)$는 $\rho$의 값 유한 개의 곱이므로 양수이다. 낱말 $u$가 $x$에 나오지 않으면 그 개수는 모든 $n$에서 $0$이어서 극한이 $0$이 되므로, 이런 $x$에는 모든 낱말이 나온다. [[null-sets-for-a-set-algebra]]의 (2)의 (iii)에 의해 $\mu_\rho$-거의 모든 $x$에 모든 낱말이 나온다. 마지막 문장은 (1)이다.
:::

## 예시와 반례

:::example[구간을 반으로 줄이는 두 사상]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x + 1}{2}$이면 $f_1([0, 1]) \cup f_2([0, 1]) = [0, 1]$이므로 끌개는 $[0, 1]$입니다. 동전을 던져 앞면이면 $0$과의 한가운데로, 뒷면이면 $1$과의 한가운데로 옮깁니다. $z_0 = 5$에서 시작해 번호가 $2, 1, 1$이면 점은 $3$, $\frac32$, $\frac34$로 갑니다. 처음 두 점은 $[0, 1]$ 밖에 있지만 셋째 점부터는 $[0, 1]$을 벗어나지 않습니다.

모든 낱말이 나오는 열을 쓰면 점들의 꼬리는 $[0, 1]$에서 조밀합니다. 다만 $[0, 1]$의 점 가운데 실제로 찾아가는 것은 $z_n$으로 나타나는 점들뿐이고, $z_0 = 5$에서 출발하면 모두 유리수입니다.
:::

:::counterexample[번호가 규칙적으로 되풀이될 때]
같은 축소사상계에서 $x = 1, 2, 1, 2, \dots$이고 $z_0 = \frac23$이라 합시다. $z_1 = \frac13$, $z_2 = \frac23$이고 그 뒤로 두 점을 오갑니다. 모든 $m$에서 $\overline{Z_m} = \left\{\frac13, \frac23\right\}$이므로 교집합도 이 두 점이고, 끌개 $[0, 1]$과 다릅니다. 글자 $1$과 $2$는 똑같이 자주 나오지만 낱말 $11$이 나오지 않습니다. 글자마다의 비율만으로는 모자랍니다.
:::

:::counterexample[확률이 0 인 글자가 있을 때]
$\rho(1) = 1$, $\rho(2) = 0$이면 $\mu_\rho$-거의 모든 $x$는 글자가 모두 $1$인 열이고, 점들은 $f_1$의 고정점으로 수렴합니다. 위의 축소사상계에서는 $0$으로 갈 뿐 $[0, 1]$을 채우지 못합니다. (3)에서 $\rho$의 값이 모두 양수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[끌개 밖에서 출발한 점]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$이고 $z_0 = \frac12$이면, 어떤 $z_n$이 끌개에 드는 일이 있을까요?

---

없습니다. 끌개 $K$는 $f_1([0, 1]) \cup f_2([0, 1]) = \left[0, \frac13\right] \cup \left[\frac23, 1\right]$의 부분집합이므로 $z_0 \notin K$입니다. $z \in [0, 1]$이고 $z \notin K$이면 $f_1(z) \notin K$입니다. $K = f_1(K) \cup f_2(K)$이고 $f_1(z) \le \frac13$은 $f_2(K)$에 들 수 없으며, $f_1$이 단사이므로 $f_1(K)$에도 들 수 없기 때문입니다. $f_2$도 마찬가지입니다. 그래도 점들은 $K$에 한없이 가까워지고, $K$의 모든 점이 꼬리의 폐포에 듭니다.
:::

:::check[사상이 하나일 때]
$N = 1$이면 이 정리는 무엇을 말할까요?

---

열은 $1, 1, 1, \dots$ 하나뿐이고 여기에는 글자 $1$로 된 모든 낱말이 나옵니다. $z_n$은 $f_1$을 $n$번 적용한 점이고 끌개는 $f_1$의 고정점 하나입니다. (iii)은 $z_n$이 고정점으로 수렴한다는 것, 곧 바나흐 고정점 정리의 결론입니다.
:::
