---
title: 주소 사상
title_en: The Address Map
aliases: [주소 사상, 부호 사상, 무한 열이 정하는 점, address map, coding map]
kind: theorem
field: dynamical-systems
msc: ["28A80", "37B10"]
level: undergrad
summary: 축소사상계의 사상들을 글자의 무한 열이 정하는 차례로 합성하면 출발점과 상관없는 점으로 수렴한다. 이 점을 열에 대응시키는 주소 사상이 연속이라는 것과, 글자를 앞에 붙이는 일이 사상을 적용하는 일에 해당한다는 것을 증명한다.
requires: [iterated-function-system, space-of-infinite-sequences-of-letters, shift-map, geometric-sequence-limit, continuity-in-metric-spaces, limit-unique-in-hausdorff, uniformly-continuous-map, contraction-mapping]
proof: full
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 3.4 (p.10), Remark 3.5 (p.10), Theorem 3.7 (i), (iii), (iv)와 (v)의 증명 (p.10–11)"
    checked: original
    note: "출처는 coding map 이라 부르고, 글자를 앞에 붙이는 일과 사상을 적용하는 일이 맞바뀌는 연속 사상으로 정의한다. Remark 3.5 는 address map 이라는 이름도 쓰인다고 적는다. Theorem 3.7 은 위상적인 축소 조건 아래에서 콤팩트 집합의 감소열의 교집합이 한 점이라는 것으로 이 사상을 만든다. (v)의 증명은 낱말 하나를 끝없이 되풀이한 열의 점이 그 낱말의 합성의 고정점이라는 것을 보이고, 이것은 (4)와 같다. 이 항목은 완비 거리공간의 축소 사상에서 코시 수열의 극한으로 만들고, (1)과 (3)의 오차를 수로 적는다. 증명은 이 사이트의 도구로 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고, $c$, 낱말의 합성 $f_u$, $c_u$는 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 것이다. $S = \{1, \dots, N\}$이고, 무한 열의 공간 $S^{\mathbb{N}}$과 그 거리는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 것이다(그 항목에서는 $E$로 쓴다). $a \in X$에 대하여 $D_a = \max_{1 \le i \le N} d(a, f_i(a))$로 쓴다.

**열 앞에 낱말 붙이기.** 길이 $n$인 낱말 $u$와 $x \in S^{\mathbb{N}}$에 대하여, $k \le n$이면 $k$번째 글자가 $u_k$이고 $k > n$이면 $k$번째 글자가 $x_{k-n}$인 열을 $ux$로 쓴다.

1. (주소의 점) $x \in S^{\mathbb{N}}$이고 $a \in X$이면 $n$번째 항이 $f_{x_1 \cdots x_n}(a)$인 수열은 $X$에서 수렴하고, 그 극한은 $a$와 상관없이 $x$만으로 정해진다. 이 극한을 $\operatorname{adr}(x)$로 쓴다. $0$ 이상인 모든 정수 $n$에서
   $$
   d\bigl(f_{x_1 \cdots x_n}(a), \operatorname{adr}(x)\bigr) \le \frac{c^n D_a}{1 - c}
   $$
   이다.
2. (글자 붙이기) $u$가 낱말이고 $x \in S^{\mathbb{N}}$이면 $\operatorname{adr}(ux) = f_u(\operatorname{adr}(x))$이다.
3. (연속) $x, y \in S^{\mathbb{N}}$의 처음 $n$글자가 같으면($n \ge 0$) 모든 $a \in X$에서
   $$
   d(\operatorname{adr}(x), \operatorname{adr}(y)) \le \frac{2 c^n D_a}{1 - c}
   $$
   이다. 따라서 $\operatorname{adr} : S^{\mathbb{N}} \to X$는 고르게 연속이고 연속이다.
4. (되풀이되는 열) $u$가 길이 $1$ 이상인 낱말이면 $f_u$의 고정점은 정확히 하나이고, 그것은 $\operatorname{adr}(u^{\infty})$이다. $u^{\infty}$는 [[shift-map|이동 사상과 그 주기점]]의 것, 곧 $u$를 끝없이 이어 붙인 열이다.

$\operatorname{adr}$를 $\mathbf{f}$의 **주소 사상**(address map)이라 하고, $\operatorname{adr}(x) = p$인 열 $x$를 점 $p$의 **주소**(address)라 한다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$; the number $c$ and the compositions $f_u$ and products $c_u$ along words are as in the entry on iterated function systems. $S = \{1, \dots, N\}$, and the space $S^{\mathbb{N}}$ of infinite sequences with its metric is as in the entry on the space of infinite sequences of finitely many letters (where it is written $E$). For $a \in X$ we write $D_a = \max_{1 \le i \le N} d(a, f_i(a))$.

**Prefixing a word.** For a word $u$ of length $n$ and $x \in S^{\mathbb{N}}$, $ux$ denotes the sequence whose $k$th letter is $u_k$ for $k \le n$ and $x_{k-n}$ for $k > n$.

1. (The point of an address) If $x \in S^{\mathbb{N}}$ and $a \in X$, the sequence with $n$th term $f_{x_1 \cdots x_n}(a)$ converges in $X$, and its limit depends only on $x$, not on $a$. This limit is written $\operatorname{adr}(x)$. For every integer $n \ge 0$,
   $$
   d\bigl(f_{x_1 \cdots x_n}(a), \operatorname{adr}(x)\bigr) \le \frac{c^n D_a}{1 - c}.
   $$
2. (Prefixing letters) If $u$ is a word and $x \in S^{\mathbb{N}}$, then $\operatorname{adr}(ux) = f_u(\operatorname{adr}(x))$.
3. (Continuity) If the first $n$ letters of $x, y \in S^{\mathbb{N}}$ agree ($n \ge 0$), then for every $a \in X$
   $$
   d(\operatorname{adr}(x), \operatorname{adr}(y)) \le \frac{2 c^n D_a}{1 - c}.
   $$
   Hence $\operatorname{adr} : S^{\mathbb{N}} \to X$ is uniformly continuous and continuous.
4. (Repeating sequences) If $u$ is a word of length at least $1$, then $f_u$ has exactly one fixed point, namely $\operatorname{adr}(u^{\infty})$. Here $u^{\infty}$ is as in the entry on the shift map and its periodic points, that is, the sequence obtained by repeating $u$ without end.

The map $\operatorname{adr}$ is called the **address map** of $\mathbf{f}$, and a sequence $x$ with $\operatorname{adr}(x) = p$ is called an **address** of the point $p$.
:::

## 직관

우편 주소는 큰 단위에서 작은 단위로 적습니다. 도시를 정하면 그 안의 구가 정해지고, 구를 정하면 그 안의 길이 정해집니다. 무한 열 $x$도 그렇게 읽습니다. 충분히 큰 공 $C$를 하나 잡아 두면, 첫 글자는 $f_{x_1}(C)$라는 조각을 정하고 둘째 글자는 그 안의 조각 $f_{x_1 x_2}(C)$를 정합니다. 글자를 하나 읽을 때마다 조각의 크기에 $c$ 이하의 수가 곱해지므로, 끝까지 읽으면 남는 자리는 한 점입니다. 그 점이 $\operatorname{adr}(x)$입니다.

합성의 차례가 중요합니다. $f_{x_1 \cdots x_n}$은 새 글자의 사상을 맨 안쪽에 넣습니다. 그래서 새 글자가 이미 정해진 조각을 벗어나지 않고 그 안에서만 움직이며, 수열이 수렴합니다. 새 사상을 바깥쪽에 붙여 $f_{x_n} \circ \dots \circ f_{x_1}$로 두면 점은 조각에서 조각으로 뛰어다닐 수 있고, 수렴하지 않는 예가 아래에 있습니다.

(3)은 두 주소의 앞부분이 길게 같으면 두 점이 가깝다는 것입니다. 거꾸로는 성립하지 않을 수 있습니다. 이웃한 두 조각이 맞닿아 있으면 첫 글자부터 다른 두 주소가 같은 점을 가리키기도 합니다.

## 증명

:::idea
모든 낱말 $v$에서 $a$와 $f_v(a)$ 사이의 거리가 하나의 수 이하라는 것을 쓴다. $f_{x_1 \cdots x_m}(a)$는 $f_v(a)$에 $f_{x_1 \cdots x_n}$을 적용한 것이므로, 그 거리에 $c^n$을 곱한 어림이 나온다. 나머지는 이 어림에서 극한을 취해 얻는다.
:::

:::hint
$n \le m$일 때 $x_1 \cdots x_m$을 $x_1 \cdots x_n$과 나머지 낱말 $v$로 자르고, $f_{x_1 \cdots x_n}$을 $a$와 $f_v(a)$에 적용한 두 점을 견주어 보라.
:::

:::hint
$u^{\infty}$의 앞에 $u$를 붙이면 어떤 열이 되는가?
:::

:::proof
$M_a = \dfrac{D_a}{1 - c}$로 둔다. [[iterated-function-system]]의 (3)에 의해 모든 낱말 $v$에서 $d(a, f_v(a)) \le M_a$이다. 또 같은 항목의 (2)에 의해 길이 $n$인 낱말 $u$에서 $f_u$는 $c^n$-립시츠이다. $0 \le c < 1$이므로 [[geometric-sequence-limit]]의 (1)에 의해 $c^n$은 $0$으로 수렴한다.

**1의 증명.** $0 \le n \le m$이고 $x_1 \cdots x_m = uv$, $u = x_1 \cdots x_n$이라 하자. $f_{uv} = f_u \circ f_v$이므로
$$
\begin{aligned}
&d\bigl(f_{x_1 \cdots x_n}(a), f_{x_1 \cdots x_m}(a)\bigr) \\
&\quad = d\bigl(f_u(a), f_u(f_v(a))\bigr) \\
&\quad \le c^n d(a, f_v(a)) \le c^n M_a
\end{aligned}
$$
이다. $c^n M_a$가 $0$으로 수렴하므로 이 수열은 코시 수열이고, $X$가 완비이므로 어떤 $p \in X$로 수렴한다. $n$을 고정하고 위 부등식에서 $m$을 키우면, 한 점까지의 거리가 연속이므로([[continuity-in-metric-spaces]]의 (3)) $d(f_{x_1 \cdots x_n}(a), p) \le c^n M_a$이다.

$b \in X$이면 $d(f_{x_1 \cdots x_n}(a), f_{x_1 \cdots x_n}(b)) \le c^n d(a, b)$이고 오른쪽이 $0$으로 수렴하므로 $f_{x_1 \cdots x_n}(b)$도 $p$로 수렴한다. 따라서 극한은 $a$와 상관없다.

**2의 증명.** $u$의 길이를 $n$이라 하자. $m$이 자연수이면 $ux$의 처음 $n + m$글자는 $u x_1 \cdots x_m$이므로
$$
f_{u x_1 \cdots x_m}(a) = f_u\bigl(f_{x_1 \cdots x_m}(a)\bigr)
$$
이다. $m$을 키우면 왼쪽은 (1)에 의해 $\operatorname{adr}(ux)$로 수렴한다. $d\bigl(f_u(f_{x_1 \cdots x_m}(a)), f_u(\operatorname{adr}(x))\bigr) \le c_u\, d(f_{x_1 \cdots x_m}(a), \operatorname{adr}(x))$이므로 오른쪽은 $f_u(\operatorname{adr}(x))$로 수렴한다. 극한은 하나뿐이므로([[limit-unique-in-hausdorff]]의 (1)) 둘은 같다.

**3의 증명.** 처음 $n$글자가 같으면 $f_{x_1 \cdots x_n}(a) = f_{y_1 \cdots y_n}(a)$이다. (1)의 어림을 $x$와 $y$에 쓰고 삼각부등식을 쓰면 첫 주장을 얻는다. $\varepsilon > 0$이라 하자. $a \in X$를 하나 잡고 $2 c^n M_a < \varepsilon$인 자연수 $n$을 잡으면, $S^{\mathbb{N}}$에서 거리가 $\frac1n$보다 작은 두 열은 [[space-of-infinite-sequences-of-letters]]의 (2)에 의해 처음 $n$글자가 같으므로 두 점의 거리가 $\varepsilon$보다 작다. 따라서 $\operatorname{adr}$는 고르게 연속이고, 고르게 연속인 사상은 연속이다([[uniformly-continuous-map]]의 (2)).

**4의 증명.** $u$의 길이를 $n \ge 1$이라 하자. $u^{\infty}$ 앞에 $u$를 붙인 열은 다시 $u^{\infty}$이므로 (2)에 의해 $\operatorname{adr}(u^{\infty}) = f_u(\operatorname{adr}(u^{\infty}))$이다. 곧 $\operatorname{adr}(u^{\infty})$는 $f_u$의 고정점이다. $f_u$는 $c^n$-립시츠이고 $c^n < 1$이므로 축소 사상이고, 고정점은 [[contraction-mapping|축소 사상과 고정점]]의 (2)에 의해 많아야 하나이다.
:::

## 예시와 반례

:::example[이진 전개]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x + 1}{2}$이라 합시다. 글자 $1$을 숫자 $0$으로, 글자 $2$를 숫자 $1$로 읽으면 $f_{x_1 \cdots x_n}(0)$은 이진 소수의 처음 $n$자리까지의 값입니다. 예를 들어 $f_{212}(0) = f_2\left(f_1\left(\frac12\right)\right) = f_2\left(\frac14\right) = \frac58$이고, 이진법으로 $0.101$입니다. 따라서 $\operatorname{adr}(x)$는 그 이진 소수가 나타내는 실수입니다.

$D_0 = \frac12$이고 $c = \frac12$이므로 (1)의 오차는 $2^{-n}$입니다. 이진 소수를 $n$자리에서 자를 때의 오차와 같습니다.
:::

:::example[주소가 둘인 점]
같은 축소사상계에서 $x$를 $1$ 뒤에 $2$만 이어지는 열, $y$를 $2$ 뒤에 $1$만 이어지는 열이라 합시다. $f_2$의 고정점은 $1$이고 $f_1$의 고정점은 $0$이므로 (4)와 (2)에 의해 $\operatorname{adr}(x) = f_1(1) = \frac12$, $\operatorname{adr}(y) = f_2(0) = \frac12$입니다. 두 열은 첫 글자부터 다르지만 같은 점의 주소입니다. 주소 사상은 단사가 아닐 수 있습니다.
:::

:::counterexample[새 글자의 사상을 바깥쪽에 붙일 때]
같은 축소사상계에서 글자 $1$과 $2$가 번갈아 나오는 열 $x = 1, 2, 1, 2, \dots$를 보고, $z_0 = \frac13$, $z_n = f_{x_n}(z_{n-1})$이라 합시다. $z_1 = \frac16$, $z_2 = \frac{7}{12}$이고, 번갈아 적용하면 짝수 번째는 $f_2 \circ f_1$의 고정점 $\frac23$로, 홀수 번째는 $f_1 \circ f_2$의 고정점 $\frac13$으로 다가갑니다. 수열은 수렴하지 않습니다. 이에 견주어 $f_{x_1 \cdots x_n}(z_0)$은 $\operatorname{adr}(x) = \frac13$으로 수렴합니다.
:::

## 확인 질문

:::check[축소 상수가 모두 0 인 경우]
모든 $i$에서 $f_i$가 한 점 $p_i$로 보내는 사상이면 $\operatorname{adr}(x)$는 무엇일까요?

---

$f_{x_1 \cdots x_n}$은 맨 마지막에 $f_{x_1}$을 적용하므로 $n \ge 1$이면 값이 $p_{x_1}$입니다. 따라서 $\operatorname{adr}(x) = p_{x_1}$이고, 첫 글자만으로 정해집니다. $c = 0$이면 $n \ge 1$일 때 (3)의 오른쪽이 $0$이라는 것과 맞습니다.
:::

:::check[처음 몇 글자 뒤로 되풀이되는 주소]
이진 전개의 축소사상계에서 $2$ 뒤에 $1, 2$가 끝없이 되풀이되는 열의 점을 구해 보세요.

---

$1, 2$가 되풀이되는 열의 점은 $f_1 \circ f_2$의 고정점입니다. $f_1(f_2(t)) = \frac{t + 1}{4} = t$에서 $t = \frac13$입니다. 앞에 $2$를 붙이면 (2)에 의해 $f_2\left(\frac13\right) = \frac23$입니다. 열 $2, 1, 2, 1, \dots$은 $21$이 되풀이되는 열이기도 하므로 $f_2 \circ f_1$의 고정점 $\frac23$과 맞습니다.
:::
