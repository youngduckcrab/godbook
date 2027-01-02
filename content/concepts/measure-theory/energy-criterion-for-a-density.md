---
title: 밀도가 있을 조건과 에너지의 상한
title_en: "Energy Criterion for the Existence of a Density"
aliases: ["에너지 판정", "부분 σ-대수 위의 밀도의 존재 조건", "정렬할 수 있는 σ-대수의 밀도", "energy criterion", "existence of a density on a sub-sigma-algebra"]
kind: theorem
field: measure-theory
msc: ["28A15", "60A10", "03E25"]
level: grad
summary: "열로 생성된다는 가정이 없는 부분 σ-대수에서, 확률보다 크지 않은 측도의 밀도가 있을 조건을 에너지로 가린다. 에너지의 상한에 다가가는 사건의 유한열의 열이 있는 것과 밀도가 있는 것이 같다는 것, σ-대수를 정렬할 수 있으면 그런 열과 밀도가 정렬로 정해진다는 것을 증명한다."
requires: [density-on-a-finite-subalgebra, density-of-a-dominated-measure, probability-space, independence-of-sigma-algebras, measure-examples, lp-seminorm-on-a-probability-space, well-ordered-set, rationals-are-countable, rationals-are-dense, upper-bound-and-supremum]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 1.1–1.2절 (p.76–78), 2.3절 Definition 2.15 (p.82), Lemma 2.19 (p.83), 3장 3절 Theorem 3.2 (p.87), Theorem 3.6 (p.88)"
    checked: original
    note: "출처는 아무 부분 σ-대수에서 조건부 기댓값을 L² 의 사영(p.82)과 라돈–니코딤 정리(p.88)의 두 길로 얻고, 두 길 모두 힐베르트 공간의 정리에 기댄다. 이 항목은 존재를 조건 없이 말하지 않고, 사건의 유한열의 에너지로 존재와 같은 조건을 적는다. 진술과 증명은 이 사이트에서 정리한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 거의 확실히, $\mathbb{E}(X; A)$는 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. $\nu \le P$, 사건의 유한열 $F$에 대한 $h_F$와 에너지 $e(F)$는 [[density-on-a-finite-subalgebra|유한 부분집합족에 대한 밀도와 에너지]]의 것이고, 사건의 열이 주는 밀도는 [[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]의 것이다. 정렬 순서와 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$는 $\mathcal{F}$의 부분 σ-대수, $\nu$는 $(\Omega, \mathcal{F})$ 위의 측도로서 $\nu \le P$이다.

**𝒢 위의 밀도.** $\mathcal{G}$-가측이고 적분가능한 확률변수 $h$가 모든 $B \in \mathcal{G}$에서 $\nu(B) = \mathbb{E}(h; B)$일 때 $h$를 $\mathcal{G}$ 위의 $\nu$의 **밀도**라 한다.

**에너지의 상한.** $\mathcal{G}$의 원소의 유한열 $F$ 전체에서 $e(F)$의 [[upper-bound-and-supremum|상한]]을 $s$로 쓴다. 에너지는 $1$ 이하이므로 $s$는 실수이다.

다음이 성립한다.

1. (판정) 다음은 서로 같은 말이다.
   - (a) $\mathcal{G}$ 위의 $\nu$의 밀도가 있다.
   - (b) $\mathcal{G}$의 원소의 유한열의 열 $(F_n)$으로서 $e(F_n)$이 $s$로 수렴하는 것이 있다.
   - (c) $\mathcal{G}$의 원소의 열 $(C_k)$로서 $e((C_1, \dots, C_n))$이 $s$로 수렴하는 것이 있다.
2. (만드는 법) $(C_k)$가 (c)와 같으면, $(C_k)$가 주는 $\nu$의 밀도가 $\mathcal{G}$ 위의 $\nu$의 밀도이다.
3. (유일성과 상한의 뜻) $h$가 $\mathcal{G}$ 위의 $\nu$의 밀도이면 거의 확실히 $0 \le h \le 1$이고 $\mathbb{E}(h^2) = s$이다. $\mathcal{G}$-가측인 확률변수 $h'$이 $\mathcal{G}$ 위의 $\nu$의 밀도인 것은 정확히 거의 확실히 $h' = h$일 때이다.
4. (정렬할 수 있을 때) $\mathcal{G}$를 정렬할 수 있으면 $\nu \le P$인 모든 측도 $\nu$에 $\mathcal{G}$ 위의 밀도가 있다. 더 자세히, $\mathcal{G}$의 정렬 순서 하나를 정하면 $\nu \le P$인 측도 $\nu$마다 $\mathcal{G}$ 위의 밀도 하나가 정해지고, 그 값은 모든 점에서 $0$ 이상 $1$ 이하이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $\mathcal{G}$ a sub-σ-algebra of $\mathcal{F}$ and $\nu \le P$ a measure on $(\Omega, \mathcal{F})$. A $\mathcal{G}$-measurable integrable random variable $h$ with $\nu(B) = \mathbb{E}(h; B)$ for all $B \in \mathcal{G}$ is called a **density** of $\nu$ on $\mathcal{G}$. Let $s$ be the supremum of the energies $e(F)$ over all finite sequences $F$ of elements of $\mathcal{G}$; it is a real number at most $1$.

1. The following are equivalent: (a) $\nu$ has a density on $\mathcal{G}$; (b) there is a sequence $(F_n)$ of finite sequences of elements of $\mathcal{G}$ with $e(F_n) \to s$; (c) there is a sequence $(C_k)$ of elements of $\mathcal{G}$ with $e((C_1, \dots, C_n)) \to s$.
2. If $(C_k)$ is as in (c), then the density of $\nu$ given by $(C_k)$ is a density of $\nu$ on $\mathcal{G}$.
3. If $h$ is a density of $\nu$ on $\mathcal{G}$, then $0 \le h \le 1$ almost surely and $\mathbb{E}(h^2) = s$. A $\mathcal{G}$-measurable random variable $h'$ is a density of $\nu$ on $\mathcal{G}$ exactly when $h' = h$ almost surely.
4. If $\mathcal{G}$ can be well-ordered, then every measure $\nu \le P$ has a density on $\mathcal{G}$. More precisely, a fixed well-order of $\mathcal{G}$ determines, for each measure $\nu \le P$, one density of $\nu$ on $\mathcal{G}$, and its values lie in $[0, 1]$ everywhere.
:::

## 직관

σ-대수가 사건의 열로 생성되면 그 사건을 차례로 물어 밀도를 만들 수 있었습니다. 열로 생성된다는 것을 모르는 σ-대수에서는 무엇부터 물어야 할지가 문제입니다. 에너지가 그 답을 줍니다. 에너지가 상한 $s$에 다가갈 때까지만 물으면 됩니다.

시험공부에 견주어 봅시다. 어떤 과목에서 얻을 수 있는 점수의 상한이 $s$이고, 책 몇 권을 차례로 읽어 점수가 $s$에 다가갔다고 합시다. 그러면 아직 읽지 않은 책 한 권을 더 읽어도 점수가 오를 여지가 없습니다. 이 정리에서는 점수가 오르지 않으면 아는 것도 바뀌지 않습니다. 에너지가 늘어난 양이 곧 밀도가 바뀐 양이기 때문입니다. 그래서 읽지 않은 사건 $B$에 대해서도 밀도는 이미 옳은 답을 내놓습니다.

(b)는 "상한에 가까운 유한열이 얼마든지 있다"보다 많은 것을 말합니다. 상한의 뜻에서 나오는 것은 자연수 $n$마다 $e(F) > s - 1/n$인 $F$가 있다는 것이고, (b)는 그런 것을 번호마다 하나씩 정한 열 하나를 요구합니다. $\mathcal{G}$에 정렬 순서가 있으면 그 정하는 일을 순서가 대신합니다.

## 증명

:::idea
(c)의 열이 생성하는 작은 σ-대수에서 밀도 $h$를 만든다. $\mathcal{G}$의 사건 $B$를 열의 앞에 붙여 새 밀도를 만들어도 에너지는 $s$를 넘지 못하므로 새 밀도는 거의 확실히 $h$와 같다. 그래서 $h$는 $B$에서도 등식을 만족한다. 거꾸로 밀도 $h$가 있으면 $h$가 유리수보다 큰 집합들이 (c)의 열이다.
:::

:::hint
$B$를 앞에 붙인 열의 밀도를 $h''$이라 하면 $\mathbb{E}((h'' - h_n)^2)$은 무엇과 같은가? 여기서 $h_n$은 $(C_1, \dots, C_n)$의 밀도이다.
:::

:::proof
$\mathcal{G}$의 원소의 열 $(C_k)$에 대하여 $h_n$을 $(C_1, \dots, C_n)$에 대한 $\nu$의 밀도, $e_n$을 그 에너지라 쓴다.

**(c)이면 (a), 그리고 (2).** $(C_k)$가 (c)와 같고 $h$가 $(C_k)$가 주는 $\nu$의 밀도라 하자. [[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]의 (1)과 (2)에 의해 $h$는 $\mathcal{G}$-가측이고 $0 \le h \le 1$이며 $\mathbb{E}((h_n - h)^2)$은 $0$으로 수렴한다.

$B \in \mathcal{G}$라 하자. 첫 항이 $B$이고 $k + 1$번째 항이 $C_k$인 열이 주는 밀도를 $h''$이라 하고, 이 열이 생성한 σ-대수를 $\mathcal{G}''$이라 하자. $\mathcal{G}'' \subseteq \mathcal{G}$이고 이 열의 처음 몇 항의 에너지는 $s$ 이하이므로 같은 항목의 (2)에 의해 $\mathbb{E}((h'')^2) \le s$이다. $C_1, \dots, C_n$은 $\mathcal{G}''$의 원소이므로 [[density-on-a-finite-subalgebra|유한 부분집합족에 대한 밀도와 에너지]]의 (3)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((h'' - h_n)^2\bigr) \\
&\quad = \mathbb{E}\bigl((h'')^2\bigr) - e_n \le s - e_n
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (2)에 의해
$$
\begin{aligned}
&\lVert h'' - h \rVert_2 \\
&\quad \le \lVert h'' - h_n \rVert_2 + \lVert h_n - h \rVert_2
\end{aligned}
$$
이므로 왼쪽은 $0$이고 거의 확실히 $h'' = h$이다. $B \in \mathcal{G}''$이므로
$$
\nu(B) = \mathbb{E}(h''; B) = \mathbb{E}(h; B)
$$
이다. 그러므로 $h$는 $\mathcal{G}$ 위의 밀도이다.

**(b)이면 (c).** $(F_n)$이 (b)와 같다고 하자. 각 $F_n$의 앞에 $\Omega$를 붙여도 생성하는 σ-대수가 같으므로 에너지가 같다. 그래서 $F_n$의 길이 $m_n$이 모두 $1$ 이상이라 해도 된다. $F_1$의 항, $F_2$의 항, …을 차례로 이어 붙인 열을 $(C_k)$라 하자. $n \ge m_1 + \dots + m_i$이면 $\sigma(F_i) \subseteq \sigma(\{C_1, \dots, C_n\})$이므로 유한 부분집합족에 대한 밀도와 에너지의 (4)에 의해 $e(F_i) \le e_n \le s$이다. $e(F_i)$가 $s$로 수렴하므로 $(e_n)$도 $s$로 수렴한다.

**(a)이면 (c), 그리고 (3).** $h$가 $\mathcal{G}$ 위의 밀도라 하자. 유한 부분집합족에 대한 밀도와 에너지의 (3)에 의해 거의 확실히 $0 \le h \le 1$이고, $\mathcal{G}$의 원소의 모든 유한열 $F$에서 $e(F) \le \mathbb{E}(h^2)$이다. 따라서 $s \le \mathbb{E}(h^2)$이다.

$(r_k)$를 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)의 유리수의 열거라 하고 $C_k = \{h > r_k\}$로 두자. $C_k \in \mathcal{G}$이다. [[rationals-are-dense|유리수의 조밀성]]에 의해 모든 실수 $c$에서 $\{h > c\}$는 $r_k > c$인 모든 $C_k$의 합집합이고, 따라서 $h$는 $\mathcal{G}' = \sigma(\{C_k : k \in \mathbb{N}\})$에 대하여 가측이다. $\mathcal{G}' \subseteq \mathcal{G}$이므로 $h$는 $\mathcal{G}'$의 모든 원소에서도 등식을 만족한다. 열로 생성된 σ-대수 위의 밀도의 (3)과 (2)에 의해 $h$는 $(C_k)$가 주는 밀도와 거의 확실히 같고, $e_n$은 $\mathbb{E}(h^2)$으로 수렴한다. $e_n \le s$이므로 $\mathbb{E}(h^2) \le s$이다. 그러므로 $\mathbb{E}(h^2) = s$이고 (c)가 성립한다.

$h'$이 거의 확실히 $h$와 같은 $\mathcal{G}$-가측함수이면 적분이 같으므로 밀도이다. 거꾸로 $h'$도 밀도이면 $\{h' > h\}$와 $\{h' < h\}$는 $\mathcal{G}$의 원소이고, 그 위에서 $h' - h$의 적분이 $0$이므로 둘 다 확률이 $0$이다.

**(c)이면 (b).** $F_n = (C_1, \dots, C_n)$으로 두면 된다.

**(4)** $\preceq$를 $\mathcal{G}$의 정렬 순서라 하자. 먼저 $\mathcal{G}$의 원소의 유한열의 집합 가운데 공집합이 아닌 것 $E$마다 원소 하나 $c(E)$를 정한다. $E$의 원소의 길이 가운데 가장 작은 것을 $m$이라 하고 $E_0$을 $E$의 원소 가운데 길이가 $m$인 것 전체라 하자. $1 \le i \le m$인 $i$마다 차례로, $E_{i-1}$의 원소의 $i$번째 항 가운데 $\preceq$로 가장 작은 것을 $D_i$라 하고, $E_i$를 $E_{i-1}$의 원소 가운데 $i$번째 항이 $D_i$인 것 전체라 하자. 모든 $E_i$는 공집합이 아니고 $E_m$의 원소는 $(D_1, \dots, D_m)$ 하나뿐이다. 이것을 $c(E)$로 둔다.

$\nu \le P$라 하자. 자연수 $n$마다 $\mathcal{G}$의 원소의 유한열 $F$ 가운데 $e(F) > s - 1/n$인 것 전체를 $E^{(n)}$이라 하면 상한의 뜻에 의해 공집합이 아니다. $F_n = c(E^{(n)})$으로 두면 $s - 1/n < e(F_n) \le s$이므로 (b)가 성립한다. 위의 증명에서 (b)의 열로부터 (c)의 열을, (c)의 열로부터 밀도를 얻는 과정은 모두 식으로 정해져 있다. 그러므로 $\preceq$와 $\nu$로 밀도 하나가 정해지고, 그 값은 $0$ 이상 $1$ 이하이다.
:::

## 예시와 반례

:::example[가장 작은 σ-대수]
$\mathcal{G} = \{\emptyset, \Omega\}$이면 어떤 유한열의 원자도 $\Omega$ 하나이므로 모든 에너지가 $\nu(\Omega)^2$이고 $s = \nu(\Omega)^2$입니다. 밀도는 값이 $\nu(\Omega)$인 상수함수입니다. $\mathcal{G}$-가측함수는 상수뿐이므로 다른 밀도는 없습니다.
:::

:::example[정렬을 쓰지 않고 판정이 통하는 경우]
$\Omega$를 공집합이 아닌 아무 집합, $p \in \Omega$라 하고 $\mathcal{F} = \mathcal{G} = \mathscr{P}(\Omega)$, $P$를 디랙 측도 $\delta_p$([[measure-examples|측도의 예]]의 (2))로 둡시다. $\nu \le P$이면 $p$를 원소로 갖지 않는 집합에서 $\nu$의 값이 $0$이므로 $\nu = c\,\delta_p$이고 $c = \nu(\Omega)$입니다. $p$가 드는 원자에서 밀도는 늘 $c$이므로 모든 에너지가 $c^2$이고, 빈 열만 늘어놓아도 (b)가 성립합니다. $\Omega$나 $\mathscr{P}(\Omega)$를 정렬할 수 있는지는 묻지 않았습니다.
:::

:::counterexample[상한을 이루는 유한열이 없는 경우]
$\Omega = \mathbb{N}$, $\mathcal{G} = \mathscr{P}(\mathbb{N})$, $P(\{n\}) = 2^{-n}$, $\nu(\{n\}) = 2^{-n}/n$이면 밀도는 $h(n) = 1/n$입니다. 유한열 $F$의 밀도 $h_F$는 값이 유한 개이고 모든 점의 확률이 양수이므로 거의 확실히 $h$와 같을 수 없습니다. 그래서 $s - e(F) = \mathbb{E}((h - h_F)^2)$은 늘 양수입니다. (b)를 유한열 하나로 바꾸면 이 경우를 놓칩니다.
:::

## 확인 질문

:::check[(c)의 열 $(C_k)$는 $\mathcal{G}$를 생성해야 하는가?]
아닙니다. 점 $p$ 하나에 확률이 모두 놓인 위의 예에서는 모든 $C_k$를 $\Omega$로 두어도 (c)가 성립합니다. (c)가 말하는 것은 $\nu$의 밀도를 만드는 데 필요한 만큼의 사건이 들어 있다는 것이고, 그 열은 $\nu$마다 달라도 됩니다.
:::

:::check[(4)의 증명에서 정렬 순서는 몇 번 쓰였는가?]
한 곳에서만 쓰였습니다. 자연수 $n$마다 에너지가 $s - 1/n$보다 큰 유한열 가운데 하나를 정하는 곳입니다. 유한열을 길이부터 견주고 첫 항부터 차례로 가장 작은 것을 잡으므로, 필요한 것은 $\mathcal{G}$의 정렬 순서 하나입니다.
:::
