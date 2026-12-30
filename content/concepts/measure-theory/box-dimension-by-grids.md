---
title: 격자, 공, 떨어진 점으로 세기
title_en: Box Dimension by Grids, Balls and Separated Points
aliases: [격자로 재는 상자 차원, 상자 세기, box counting, packing number, separated points]
kind: theorem
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "집합과 만나는 격자 정육면체의 수, 집합을 덮는 닫힌 공의 수, 서로 떨어진 점의 최대 개수가 덮개 수와 상수배와 눈금의 상수배까지 같고, 그래서 어느 것으로 세어도 상자 차원이 같다는 것을 증명한다."
requires: [set, subset, set-operations, finite-set, subset-of-finite-set, disjoint-union-count, mathematical-induction, well-ordering-principle, archimedean-property, real-number-arithmetic, order-properties-of-reals, square-root-exists, limit-superior-and-inferior, natural-logarithm, real-power, metric-space, open-ball, compact-metric-closed-and-bounded, diameter, totally-bounded, euclidean-metric-on-rn, covering-number-at-a-scale, box-dimension]
proof: full
sources:
  - ref: lima-moreira-marstrand
    loc: "2.2절, 이진 정사각형의 성질 (4)와 그 증명 (p.4)"
    checked: original
    note: "출처는 평면의 집합 U 를 변의 길이가 U 의 지름의 두 배 이하인 이진 정사각형 네 개로 덮는다. 이 항목의 (1)의 오른쪽 부등식은 이 생각을 ℝⁿ 의 격자 정육면체에 써서, 덮개의 집합마다 만나는 정육면체를 세는 것이다. (2)–(6)의 진술과 증명은 이 사이트에서 썼다."
  - ref: david-weierstrass-box-dimension
    loc: "2절 Corollary 2.2 의 증명 (p.7–8)"
    checked: original
    note: "출처는 변의 길이가 L_m 이하인 정사각형으로 덮는 개수로 상자 차원을 읽고, 구간을 길이 L_m 인 조각으로 나눈 격자의 정사각형을 센다. 격자로 세어도 차원이 같다는 것이 이 항목의 (4)이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
덮개 수 $\operatorname{cvn}$과 변의 길이가 $\delta$인 격자 정육면체의 집합 $\mathcal{D}(\delta)$, 이진 정육면체 $\mathcal{D}_k = \mathcal{D}(2^{-k})$은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이고, 아래 상자 차원 $\underline{\dim}_{\mathrm B}$와 위 상자 차원 $\overline{\dim}_{\mathrm B}$는 [[box-dimension]]의 것이다. 닫힌 공 $C(x, r)$는 [[open-ball]]의 것이다. $n$은 자연수이고 $\mathbb{R}^n$에는 유클리드 거리를 준다.

$E \subseteq \mathbb{R}^n$이 공집합이 아니고 유계이며 $\delta > 0$이 실수라 하자. 이 항목에서 다음과 같이 쓴다.

- $G(E, \delta)$는 $E$와 만나는 $\mathcal{D}(\delta)$의 원소의 개수이다.
- $U(E, \delta)$는 $E$를 덮는, $\mathbb{R}^n$의 반지름 $\delta$인 닫힌 공의 개수 가운데 가장 작은 것이다.
- $P(E, \delta)$는 서로 다른 두 점의 거리가 언제나 $\delta$보다 큰 $E$의 유한 부분집합의 원소의 개수 가운데 가장 큰 것이다.

세 수는 모두 자연수로 정해지고, 다음이 성립한다.

1. (격자) $\operatorname{cvn}(E, \sqrt{n}\,\delta) \le G(E, \delta) \le 2^n \operatorname{cvn}(E, \delta)$이다.
2. (공) $\operatorname{cvn}(E, 2\delta) \le U(E, \delta) \le \operatorname{cvn}(E, \delta)$이다.
3. (떨어진 점) $U(E, \delta) \le P(E, \delta) \le \operatorname{cvn}(E, \delta)$이다.
4. (차원) $b > 1$이 실수이고 $k$번째 항 $a_k$가 $G(E, b^{-k})$, $U(E, b^{-k})$, $P(E, b^{-k})$ 가운데 어느 하나인 수열(모든 $k$에서 같은 것을 쓴다)을 잡으면, $k$번째 항이 $\dfrac{\ln a_k}{k \ln b}$인 수열은 유계이고 그 하극한은 $\underline{\dim}_{\mathrm B} E$, 상극한은 $\overline{\dim}_{\mathrm B} E$이다. 특히 $E$와 만나는 수준 $k$의 이진 정육면체의 개수 $G(E, 2^{-k})$로 두 차원을 구할 수 있다.
5. (모든 눈금) $t$가 실수라 하자.
   - (i) $t > \overline{\dim}_{\mathrm B} E$이면 실수 $C > 0$이 있어 $0 < \delta \le 1$인 모든 실수 $\delta$에서 $G(E, \delta)$, $U(E, \delta)$, $P(E, \delta)$가 모두 $C\delta^{-t}$ 이하이다.
   - (ii) $t < \underline{\dim}_{\mathrm B} E$이면 실수 $c > 0$이 있어 $0 < \delta \le 1$인 모든 실수 $\delta$에서 $G(E, \delta)$, $U(E, \delta)$, $P(E, \delta)$가 모두 $c\delta^{-t}$ 이상이다.
   - (iii) $t < \overline{\dim}_{\mathrm B} E$이고 $b > 1$이 실수이면, 모든 자연수 $K$에 대하여 $k \ge K$이고 $P(E, b^{-k}) > b^{kt}$인 자연수 $k$가 있다. $P$를 $G$나 $U$로 바꾸어도 성립한다.
6. ($\mathbb{R}$의 부분집합) $E \subseteq \mathbb{R}$이 공집합이 아니고 유계이면, (1)–(5)를 $E^{*} = \{te_1 : t \in E\} \subseteq \mathbb{R}^1$에 써서 $E$의 두 상자 차원을 구할 수 있다. $E^{*}$의 덮개 수와 두 차원은 $E$의 것과 같다.
:::

:::english
The covering number $\operatorname{cvn}$, the set $\mathcal{D}(\delta)$ of grid cubes of side length $\delta$, and the dyadic cubes $\mathcal{D}_k = \mathcal{D}(2^{-k})$ are those of the entry on covering numbers; the lower box dimension $\underline{\dim}_{\mathrm B}$ and the upper box dimension $\overline{\dim}_{\mathrm B}$ are those of the entry on box dimension. $C(x, r)$ is the closed ball. $n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric.

Let $E \subseteq \mathbb{R}^n$ be nonempty and bounded and let $\delta > 0$ be real. In this entry we write as follows.

- $G(E, \delta)$ is the number of elements of $\mathcal{D}(\delta)$ that meet $E$.
- $U(E, \delta)$ is the least number of closed balls of $\mathbb{R}^n$ of radius $\delta$ that cover $E$.
- $P(E, \delta)$ is the greatest number of elements of a finite subset of $E$ any two distinct points of which are at distance greater than $\delta$.

All three are well-defined natural numbers, and the following hold.

1. (Grids) $\operatorname{cvn}(E, \sqrt{n}\,\delta) \le G(E, \delta) \le 2^n \operatorname{cvn}(E, \delta)$.
2. (Balls) $\operatorname{cvn}(E, 2\delta) \le U(E, \delta) \le \operatorname{cvn}(E, \delta)$.
3. (Separated points) $U(E, \delta) \le P(E, \delta) \le \operatorname{cvn}(E, \delta)$.
4. (Dimensions) Let $b > 1$ be real and take a sequence whose $k$-th term $a_k$ is one of $G(E, b^{-k})$, $U(E, b^{-k})$, $P(E, b^{-k})$ (the same one for every $k$). Then the sequence whose $k$-th term is $\dfrac{\ln a_k}{k \ln b}$ is bounded, its limit inferior is $\underline{\dim}_{\mathrm B} E$, and its limit superior is $\overline{\dim}_{\mathrm B} E$. In particular the two dimensions can be computed from the number $G(E, 2^{-k})$ of dyadic cubes of level $k$ that meet $E$.
5. (All scales) Let $t$ be real.
   - (i) If $t > \overline{\dim}_{\mathrm B} E$, there is a real $C > 0$ such that $G(E, \delta)$, $U(E, \delta)$ and $P(E, \delta)$ are all at most $C\delta^{-t}$ for every real $\delta$ with $0 < \delta \le 1$.
   - (ii) If $t < \underline{\dim}_{\mathrm B} E$, there is a real $c > 0$ such that $G(E, \delta)$, $U(E, \delta)$ and $P(E, \delta)$ are all at least $c\delta^{-t}$ for every real $\delta$ with $0 < \delta \le 1$.
   - (iii) If $t < \overline{\dim}_{\mathrm B} E$ and $b > 1$ is real, then for every natural number $K$ there is a natural number $k \ge K$ with $P(E, b^{-k}) > b^{kt}$. The same holds with $G$ or $U$ in place of $P$.
6. (Subsets of $\mathbb{R}$) If $E \subseteq \mathbb{R}$ is nonempty and bounded, the two box dimensions of $E$ can be computed by applying (1)–(5) to $E^{*} = \{te_1 : t \in E\} \subseteq \mathbb{R}^1$. The covering numbers and the two dimensions of $E^{*}$ are those of $E$.
:::

## 직관

집합의 그림 위에 모눈종이를 겹치고 그림이 지나는 칸을 셉니다. 이것이 $G(E, \delta)$이고, 상자 차원이라는 이름이 여기서 옵니다. 덮개 수는 가장 알뜰한 덮개를 찾아야 하지만, 모눈은 세기만 하면 됩니다.

모눈으로 세면 알뜰하지 않을 수 있습니다. 작은 조각 하나가 네 칸의 모서리에 걸치면 한 개로 될 것을 네 번 셉니다. 그래도 지름이 $\delta$ 이하인 조각 하나가 걸치는 칸은 $2^n$개까지이므로 손해는 $2^n$배를 넘지 않습니다. 상수배는 상자 차원을 바꾸지 않습니다.

떨어진 점은 반대쪽에서 세는 방법입니다. 서로 $\delta$보다 먼 점을 더 놓을 수 없을 때까지 놓습니다. 그러면 $E$의 모든 점은 놓은 점 가운데 하나에서 $\delta$ 이내에 있으므로, 그 점들을 중심으로 하는 공이 $E$를 덮습니다. 그래서 점의 개수가 공의 개수 이상입니다((3)). 덮개는 차원을 위에서 누르고 떨어진 점은 아래에서 받치므로, 한 집합의 차원을 구할 때는 둘을 하나씩 찾는 일이 많습니다.

## 증명

:::idea
(1)–(3)은 덮개 하나에서 다른 덮개를 만드는 일입니다. (4)와 (5)는 이 부등식들을 [[box-dimension]]의 비교에 넣으면 나옵니다. 눈금에 붙은 상수 $\sqrt{n}$과 $2$는 $b$의 거듭제곱 하나로 덮어 버립니다.
:::

:::hint
원소의 개수가 $P(E, \delta)$인 떨어진 점의 집합 $S$와 $S$에 들지 않는 점 $x \in E$를 잡으십시오. $S \cup \{x\}$는 왜 떨어진 점의 집합이 아닙니까?
:::

:::hint
$\sqrt{n} \le b^c$인 $c$를 잡으면 $\sqrt{n}\,b^{-(k + c)} \le b^{-k}$입니다. $G(E, b^{-(k + c)})$와 $\operatorname{cvn}(E, b^{-k})$을 견주십시오.
:::

:::proof
"덮개 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]], "차원 (n)"은 [[box-dimension]]의 번호이다. 덮개 (7)에 의해 $E$는 완전유계이므로 모든 $\delta > 0$에서 $\operatorname{cvn}(E, \delta)$가 있다.

**1의 증명.** $E$와 만나는 $\mathcal{D}(\delta)$의 원소는 덮개 (4)의 (ii)에 의해 유한 개이고, $E \ne \emptyset$이므로 덮개 (4)의 (i)에 의해 하나 이상이다. 곧 $G(E, \delta)$는 자연수이다. 이 정육면체들은 $E$를 덮고 덮개 (5)의 (i)에 의해 지름이 $\sqrt{n}\,\delta$ 이하이므로 $\operatorname{cvn}(E, \sqrt{n}\,\delta) \le G(E, \delta)$이다.

$N = \operatorname{cvn}(E, \delta)$라 하고 지름이 $\delta$ 이하인 집합 $A_1, \dots, A_N$으로 $E$를 덮자. $E$와 만나는 정육면체는 어떤 $A_j$와 만난다. $A_j$와 만나는 $\mathcal{D}(\delta)$의 원소는 덮개 (4)의 (iii)에 의해 $2^n$개 이하이다. [[disjoint-union-count]]의 (3)을 되풀이하면 $A_1, \dots, A_N$ 가운데 어느 하나와 만나는 정육면체는 모두 $2^n N$개 이하이다.

**3의 증명의 앞부분.** $S$가 $E$의 유한 부분집합이고 서로 다른 두 점의 거리가 언제나 $\delta$보다 크면, 덮개 (1)의 (v)에 의해 $|S| \le \operatorname{cvn}(E, \delta)$이다. 한 점 집합이 이런 $S$이므로 그 원소의 개수들의 집합은 공집합이 아니고 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 가장 큰 것이 있고, $1 \le P(E, \delta) \le \operatorname{cvn}(E, \delta)$이다.

**2의 증명과 3의 나머지.** $|S| = P(E, \delta)$인 떨어진 점의 집합 $S$를 잡는다. $x \in E$라 하자. $x \in S$이면 $x \in C(x, \delta)$이다. $x \notin S$이면 $S \cup \{x\}$는 원소가 $|S| + 1$개이므로 떨어진 점의 집합이 아니고, 새로 생긴 쌍 가운데 $\lVert x - s \rVert \le \delta$인 $s \in S$가 있다. 따라서 $E$는 $s \in S$를 중심으로 하는 닫힌 공 $C(s, \delta)$ $|S|$개로 덮인다. 그러므로 $E$를 덮는 반지름 $\delta$인 닫힌 공의 개수 가운데 가장 작은 것 $U(E, \delta)$가 있고, $U(E, \delta) \le P(E, \delta) \le \operatorname{cvn}(E, \delta)$이다.

$C(x, \delta)$의 두 점의 거리는 삼각부등식에 의해 $2\delta$ 이하이므로, 이 공은 유계이고 [[diameter]]의 (2)의 (iii)에 의해 지름이 $2\delta$ 이하이다. 따라서 $E$를 덮는 닫힌 공 $U(E, \delta)$개는 $E$를 지름이 $2\delta$ 이하인 집합으로 덮고, $\operatorname{cvn}(E, 2\delta) \le U(E, \delta)$이다.

**4의 증명.** (1)–(3)에 의해, 실수 $h = \max\{2, \sqrt{n}\}$과 $H = 2^n$으로 두면, $\delta > 0$이고 $N$이 $G(E, \delta)$, $U(E, \delta)$, $P(E, \delta)$ 가운데 하나일 때
$$
\begin{aligned}
&\operatorname{cvn}(E, h\delta) \le N \\
&\quad \le H \operatorname{cvn}(E, \delta) \qquad (\ast)
\end{aligned}
$$
이다. 첫째 부등식은 덮개 (2)에 의해 $\operatorname{cvn}(E, h\delta)$가 $\operatorname{cvn}(E, \sqrt{n}\,\delta)$와 $\operatorname{cvn}(E, 2\delta)$ 이하이기 때문이다.

$v_k = \operatorname{cvn}(E, b^{-k})$로 두자. 차원 (3)의 (iii)에 의해 $\dfrac{\ln v_k}{k \ln b}$의 하극한과 상극한은 $\underline{\dim}_{\mathrm B} E$와 $\overline{\dim}_{\mathrm B} E$이다. $1 \le a_k \le H v_k$이므로 차원 (1)의 (vi)을 $c = 0$으로 쓰면, $\dfrac{\ln a_k}{k \ln b}$는 유계이고 그 하극한과 상극한은 각각 $\underline{\dim}_{\mathrm B} E$ 이하, $\overline{\dim}_{\mathrm B} E$ 이하이다. 거꾸로 $h \le b^c$인 자연수 $c$를 잡으면 $h b^{-(k + c)} \le b^{-k}$이므로, 덮개 (2)와 $(\ast)$에 의해
$$
v_k \le \operatorname{cvn}(E, h b^{-(k + c)}) \le a_{k + c}
$$
이다. 이번에는 차원 (1)의 (vi)을 $a'_k = v_k$에 쓰면 반대쪽 부등식을 얻는다.

**5의 증명.** (i) 차원 (3)의 (i)의 상수를 $C_1$로 쓰면, $(\ast)$에 의해 세 수는 $HC_1\delta^{-t}$ 이하이다. $C = HC_1$로 된다.

(ii) 차원 (3)의 (ii)의 $c$를 $c_1$로 쓰고 $c = \min\{1, h^{-t}\} \cdot \min\{1, c_1\}$로 두자. $h\delta \le 1$이면 $(\ast)$에 의해 세 수는 $c_1 (h\delta)^{-t} = c_1 h^{-t} \delta^{-t} \ge c\delta^{-t}$ 이상이다. $h\delta > 1$이면 $1 \le \delta^{-1} < h$이다. $t \ge 0$이면 $\delta^{-t} \le h^t$이므로 $c\delta^{-t} \le h^{-t}h^t = 1$이고, $t < 0$이면 $\delta^{-t} \le 1$이므로 $c\delta^{-t} \le 1$이다. 세 수는 자연수이므로 $1$ 이상이다.

(iii) (4)에 의해 $\dfrac{\ln P(E, b^{-k})}{k \ln b}$의 상극한은 $\overline{\dim}_{\mathrm B} E$이고, 차원 (1)의 (iii)을 쓴다. $G$와 $U$에서도 같다.

**6의 증명.** 차원 (5)이다.
:::

## 예시와 반례

:::example[원둘레의 상자 차원을 모눈으로 세기]
$E = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$의 상자 차원은 $1$입니다. $k \ge 1$이라 하고 떨어진 점과 덮개를 하나씩 찾습니다. 위쪽 반원에서 $x_1 = -1 + 2^{1 - k} j$($0 \le j \le 2^k$)인 점 $2^k + 1$개는 첫째 좌표가 서로 $2^{1 - k}$ 이상 다르므로 $P(E, 2^{-k}) \ge 2^k + 1$입니다. 위로는 원둘레를 똑같은 호 $2^{k + 3}$개로 나눕니다. 호의 길이는 $\frac{2\pi}{2^{k + 3}} < 2^{-k}$이고 두 점의 거리는 그 사이 호의 길이 이하이므로 $\operatorname{cvn}_k(E) \le 8 \cdot 2^k$입니다. (3)에 의해 $P(E, 2^{-k})$은 $2^k$과 $8 \cdot 2^k$ 사이에 있고, (4)에 의해 상자 차원은 $1$입니다.
:::

:::example[한 점이 격자에 놓이는 자리]
$\mathbb{R}^2$에서 $E = \{(0, 0)\}$이면 $G(E, \delta) = U(E, \delta) = P(E, \delta) = 1$입니다. $E$를 $\{(-\varepsilon, 0), (\varepsilon, 0)\}$($0 < \varepsilon < \delta/2$)으로 바꾸면 두 점은 서로 다른 격자 정육면체에 들어 $G(E, \delta) = 2$이지만, 거리가 $2\varepsilon < \delta$이므로 $\operatorname{cvn}(E, \delta) = P(E, \delta) = 1$입니다.
:::

:::counterexample[공의 수와 떨어진 점의 수가 다른 경우]
$\mathbb{R}^1$에서 $E = \{te_1 : 0 \le t \le 2\}$, $\delta = 1$이면 $C(e_1, 1)$ 하나가 $E$를 덮으므로 $U(E, 1) = 1$입니다. $0$과 $2e_1$의 거리는 $2 > 1$이므로 $P(E, 1) \ge 2$이고, 길이가 $1$인 구간 둘로 $E$를 덮으므로 (3)에 의해 $P(E, 1) = 2$입니다. (3)의 왼쪽 부등식은 등식이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 어떤 유계집합 $E$를 변의 길이가 $3^{-k}$인 모눈으로 세었더니 모든 자연수 $k$에서 $G(E, 3^{-k}) = 8^k$이었다. $E$의 상자 차원은?]
(4)를 $b = 3$으로 쓰면 $\frac{\ln 8^k}{k \ln 3} = \frac{\ln 8}{\ln 3}$이 모든 $k$에서 같은 값이므로 상자 차원은 $\frac{\ln 8}{\ln 3}$입니다. 약 $1.893$입니다.
:::

:::check[$P(E, \delta) \le \operatorname{cvn}(E, \delta)$에서 떨어진 점의 거리가 $\delta$보다 크다는 조건을 $\delta$ 이상으로 바꾸어도 부등식이 늘 성립하는가?]
성립하지 않습니다. $E = \{0, e_1\} \subseteq \mathbb{R}^1$, $\delta = 1$이면 두 점의 거리는 $1$ 이상이지만 $E$ 자신의 지름이 $1$이므로 $\operatorname{cvn}(E, 1) = 1$입니다.
:::
