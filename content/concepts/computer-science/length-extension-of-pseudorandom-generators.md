---
title: 의사난수 생성기의 출력 늘리기
title_en: Length Extension of Pseudorandom Generators
aliases: [늘리기 정리, 생성기의 되풀이, 스트림 암호, 독립인 씨앗 여러 개, length extension theorem, stretching a pseudorandom generator, stream cipher]
kind: theorem
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 한 글자만 늘이는 의사난수 생성기를 되풀이해서 원하는 만큼 늘이는 생성기를 만들고, 늘어난 글자의 수만큼 이점이 커질 뿐이라는 것을 혼성 논법으로 증명한다. 서로 독립인 씨앗 여러 개에 쓴 생성기는 회로의 크기를 잃지 않는다. 중간 상태를 함께 내보내면 생성기가 되지 않는다.
requires: [pseudorandom-generator, computational-indistinguishability, adversary-with-queries, boolean-circuit, uniform-distribution, independent-random-variables]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#lengthextendprgthm 과 그 증명, lec_03_pseudorandom-generators.md:125–158"
    checked: original
    note: "출처는 같은 구성을 점근적인 꼴로 적고, 중간 단계 사이를 구별하는 공격자를 가정해 거꾸로 간다. 이 항목은 크기와 이점의 손실을 수로 적고, 이웃한 두 단계의 관계를 함수 씌우기와 독립인 단어 덧붙이기로 증명한다. 출처의 출력에는 마지막 상태가 들어 있지 않다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "Lemma 49 와 그 증명, p. 69–70; 10.1절의 Theorem 48 과 그 증명, p. 65–67"
    checked: original
    note: "Lemma 49 가 (3)에 해당한다. 출처는 다른 씨앗에서 생성기를 계산하는 데 드는 크기를 잃지만, 이 항목은 고정한 단어를 조언에 두므로 잃지 않는다. Theorem 48 은 일방향 순열로 만든 생성기를 이어 쓰는 것이다. 마지막 상태까지 출력에 넣는 구성이 이 항목과 같고, 이점이 이은 횟수의 배가 되는 것도 (2)와 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$U_n$, 씨앗, $(s, \varepsilon)$-의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]]의 것이고, 회로와 크기는 [[boolean-circuit|불 회로]]의 것이다. $k, m \ge 1$과 $r, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

**되풀이.** $G : \{0, 1\}^k \to \{0, 1\}^{k+1}$이 함수라 하자. $x_0 \in \{0, 1\}^k$에 대하여 $i = 1, 2, \dots$에서 차례로
$$
\begin{aligned}
&x_i b_i = G(x_{i-1}) \\
&(x_i \in \{0, 1\}^k,\ b_i \in \{0, 1\})
\end{aligned}
$$
로 정하고,
$$
\begin{aligned}
&G^{(m)}(x_0) = b_1 b_2 \cdots b_m x_m \\
&\quad \in \{0, 1\}^{k+m}
\end{aligned}
$$
으로 둔다. $G^{(0)}(x_0) = x_0$이다. $x_i$를 $i$번째 **상태**라 한다.

1. (계산) $G$가 크기 $r$인 회로로 계산되면 $G^{(m)}$은 크기 $mr$인 회로로 계산된다.
2. (늘리기) $G$가 크기 $r$인 회로로 계산되는 $(s + (m - 1)r, \varepsilon)$-의사난수 생성기이면, $G^{(m)} : \{0, 1\}^k \to \{0, 1\}^{k+m}$은 $(s, m\varepsilon)$-의사난수 생성기이다.
3. (독립인 씨앗) $k < n$이고 $G : \{0, 1\}^k \to \{0, 1\}^n$이 $(s, \varepsilon)$-의사난수 생성기이며 $q \ge 1$이 정수이면, 길이 $k$인 단어 $q$개를 이은 $x_1 x_2 \cdots x_q$를 $G(x_1)G(x_2) \cdots G(x_q)$로 보내는 함수 $\{0, 1\}^{qk} \to \{0, 1\}^{qn}$은 $(s, q\varepsilon)$-의사난수 생성기이다.
:::

:::english
$U_n$, seeds and $(s, \varepsilon)$-pseudorandom generators are as in the entry on pseudorandom generators; circuits and size are as in the entry on Boolean circuits. Here $k, m \ge 1$ and $r, s \ge 0$ are integers and $\varepsilon \ge 0$ is real.

**Iteration.** Let $G : \{0, 1\}^k \to \{0, 1\}^{k+1}$ be a function. For $x_0 \in \{0, 1\}^k$ define successively, for $i = 1, 2, \dots$,
$$
\begin{aligned}
&x_i b_i = G(x_{i-1}) \\
&(x_i \in \{0, 1\}^k,\ b_i \in \{0, 1\}),
\end{aligned}
$$
and put
$$
\begin{aligned}
&G^{(m)}(x_0) = b_1 b_2 \cdots b_m x_m \\
&\quad \in \{0, 1\}^{k+m}.
\end{aligned}
$$
Also $G^{(0)}(x_0) = x_0$. The word $x_i$ is called the $i$th **state**.

1. (Computation) If $G$ is computed by a circuit of size $r$, then $G^{(m)}$ is computed by a circuit of size $mr$.
2. (Extension) If $G$ is an $(s + (m - 1)r, \varepsilon)$-pseudorandom generator computed by a circuit of size $r$, then $G^{(m)} : \{0, 1\}^k \to \{0, 1\}^{k+m}$ is an $(s, m\varepsilon)$-pseudorandom generator.
3. (Independent seeds) If $k < n$, $G : \{0, 1\}^k \to \{0, 1\}^n$ is an $(s, \varepsilon)$-pseudorandom generator and $q \ge 1$ is an integer, then the function $\{0, 1\}^{qk} \to \{0, 1\}^{qn}$ sending the concatenation $x_1 x_2 \cdots x_q$ of $q$ words of length $k$ to $G(x_1)G(x_2) \cdots G(x_q)$ is an $(s, q\varepsilon)$-pseudorandom generator.
:::

## 직관

빵을 만들 때 반죽의 일부를 떼어 다음 날의 씨반죽으로 남겨 두는 방법이 있습니다. 하루에 한 덩이만 더 생겨도, 날마다 되풀이하면 빵은 얼마든지 나옵니다. 여기서 씨반죽이 상태 $x_i$이고 그날 내놓는 빵이 글자 $b_i$입니다. $G$는 상태 하나에서 새 상태와 글자 하나를 만듭니다. 글자는 밖으로 내보내고 상태는 안에 둡니다.

왜 안전할까요? $x_0$이 균등하면 $x_1 b_1 = G(x_0)$은 작은 회로에게 균등한 단어와 같아 보입니다. 정말로 균등한 단어라고 치면 $b_1$은 균등한 글자이고, $x_1$은 그것과 독립인 균등한 상태입니다. 그러면 처음과 똑같은 상황에서 $m - 1$번이 남습니다. 한 번 "같은 셈 칠" 때마다 $\varepsilon$을 잃고, 뒤에 남은 계산을 판별자가 흉내 내야 하므로 크기를 많아야 $(m - 1)r$만큼 잃습니다.

(3)에서는 크기를 잃지 않습니다. 씨앗이 서로 독립이면 다른 조각을 모두 조언에 적어 둘 수 있기 때문입니다. (2)에서는 뒤의 글자들이 앞의 상태에서 나오므로 그럴 수 없습니다.

상태를 밖에 보이지 않는 것이 중요합니다. 상태를 본 사람은 그 뒤의 글자를 모두 계산할 수 있습니다. 아래 반례가 그것을 보입니다.

## 증명

:::idea
$G^{(m)}$의 앞에서부터 한 글자씩 균등한 글자로 바꾼다. 이웃한 두 단계의 차이는 $G(U_k)$와 $U_{k+1}$의 차이 하나이다.
:::

:::hint
$xb$를 $b\,G^{(j)}(x)$로 보내는 함수를 $f_j$라 하고, $f_j(G(U_k))$와 $f_j(U_{k+1})$이 각각 어떤 분포인지 본다.
:::

:::hint
앞에 균등한 글자를 독립으로 덧붙여도 구별되지 않는다는 것은 바뀌지 않는다. $j = m - 1, m - 2, \dots, 0$에서 얻은 관계를 이어 붙인다.
:::

:::proof
[[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI"를 붙여 인용한다.

**(1)** $G$를 계산하는 회로 $m$개를 이어 $x_1b_1, \dots, x_mb_m$을 차례로 구하고 출력의 번호를 $b_1, \dots, b_m, x_m$의 자리에서 고른다. [[boolean-circuit|불 회로]]의 (3)의 (i)에 의해 크기는 $mr$이다.

**(2)** $0 \le j \le m - 1$에 대하여 함수 $f_j : \{0, 1\}^{k+1} \to \{0, 1\}^{k+j+1}$을
$$
f_j(xb) = b\, G^{(j)}(x)
$$
로 정한다($|x| = k$). (1)에 의해, $j = 0$이면 게이트 없이, $f_j$는 크기 $jr$인 회로로 계산된다. 정의에 의해 $f_j(G(x_0)) = b_1 G^{(j)}(x_1) = G^{(j+1)}(x_0)$이므로 $f_j(G(U_k)) = G^{(j+1)}(U_k)$이다. 한편 $U_{k+1}$의 처음 $k$글자와 마지막 글자는 서로 독립이고 각각 균등하므로, $f_j(U_{k+1})$은 $V$가 $U_k$와 독립인 균등한 한 글자일 때의 $V G^{(j)}(U_k)$와 분포가 같다.

$jr \le (m - 1)r$이므로 가정과 CI (1), (2)의 (i)에 의해
$$
\begin{aligned}
&G^{(j+1)}(U_k) \\
&\quad \approx_{s,\varepsilon} V G^{(j)}(U_k)
\end{aligned}
$$
이다. $i = m - 1 - j$로 두고, 양쪽 앞에 그 쪽의 단어와 독립인 균등한 단어 $W_i$를 길이 $i$로 덧붙이자($i = 0$이면 덧붙이지 않는다). CI (4)를 두 조각에 쓰면, 첫 조각 $W_i$의 이점이 $0$이므로 $W_iG^{(j+1)}(U_k) \approx_{s,\varepsilon} W_i V G^{(j)}(U_k)$이다. $W_iV$는 길이 $i + 1$인 균등한 단어이므로, $0 \le i \le m$에서
$$
H_i = W_i\, G^{(m - i)}(U_k)
$$
로 두면($W_i$와 $U_k$는 독립) 방금 보인 것은 $0 \le i \le m - 1$에서 $H_i \approx_{s,\varepsilon} H_{i+1}$이라는 것이다. $H_0 = G^{(m)}(U_k)$이고, $H_m = W_mU_k$는 $U_{k+m}$과 분포가 같다. CI (1)을 $m$번 쓰면 $G^{(m)}(U_k) \approx_{s,m\varepsilon} U_{k+m}$이다.

**(3)** $U_{qk}$를 길이 $k$인 조각 $q$개로 나누면 조각들은 서로 독립이고 각각 균등하다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 그 조각에 $G$를 씌운 것도 서로 독립이다. $U_{qn}$을 길이 $n$인 조각으로 나눈 것도 서로 독립이고 균등하다. 조각마다 $G(U_k) \approx_{s,\varepsilon} U_n$이므로 CI (4)에 의해 결론을 얻는다. $qk < qn$이다.
:::

## 예시와 반례

:::example[씨앗의 길이를 두 배로]
$m = k$이면 $G^{(k)} : \{0, 1\}^k \to \{0, 1\}^{2k}$입니다. $k = 128$이고 $G$의 회로의 크기가 $r = 2^{14}$이며 $G$가 $(2^{80}, 2^{-60})$-의사난수 생성기라 가정합시다. $127 \cdot 2^{14} < 2^{21}$이므로 (2)는 $G^{(128)}$이 $(2^{80} - 2^{21}, 2^{-53})$-의사난수 생성기라고 말합니다. $2^{128}$가지 씨앗에서 $256$글자를 얻으면서 잃은 것은 $2^7$배가 된 이점과 $2^{21}$보다 작은 크기입니다.
:::

:::example[씨앗이 둘이면 이점이 커지는 경우]
(3)에서 이점이 커지는 것은 증명이 서툴러서만은 아닙니다. $\delta > 0$이고, $G$의 출력의 첫 글자가 $1$일 확률이 $\frac{1}{2} + \delta$이며, $G$가 $(1, \delta)$-의사난수 생성기라고 합시다. 독립인 씨앗 두 개의 출력에서 첫 글자들이 모두 $1$일 확률은 $\bigl(\frac{1}{2} + \delta\bigr)^2 = \frac{1}{4} + \delta + \delta^2$이므로 크기 $1$인 판별자의 이점이 $\delta + \delta^2$입니다. 하나일 때의 $\delta$보다 크고 (3)의 $2\delta$보다는 크지 않습니다.
:::

:::counterexample[상태를 함께 내보내면 무너진다]
$k \ge 1$이고 $x_1b_1x_2b_2$를 출력하는 함수 $H : \{0, 1\}^k \to \{0, 1\}^{2k+2}$를 생각합시다. $x_2b_2 = G(x_1)$이므로, 앞의 $k$글자에 $G$를 써서 뒤의 $k + 1$글자와 견주는 판별자는 $H(U_k)$에서 늘 $1$을 냅니다. $U_{2k+2}$에서는 앞의 단어가 무엇이든 확률이 $2^{-k-1}$입니다. 크기는 $r + 5(k + 1)$이고 이점은 $1 - 2^{-k-1}$입니다. $G$가 아무리 좋은 생성기라도 그렇습니다.
:::

## 확인 질문

:::check[$m = 1$이면 (2)는 무엇을 말하는가?]
$G^{(1)}(x_0) = b_1x_1$은 $G(x_0) = x_1b_1$의 글자 순서를 바꾼 것입니다. (2)는 $G$가 $(s, \varepsilon)$-의사난수 생성기이면 $G^{(1)}$도 $(s, \varepsilon)$-의사난수 생성기라는 말이고, 순서를 바꾸는 데 게이트가 들지 않으므로 당연합니다.
:::

:::check[$G^{(m)}$의 출력에서 마지막의 $x_m$을 빼고 $b_1 \cdots b_m$만 내면 어떻게 되는가?]
$m > k$이면 여전히 $(s, m\varepsilon)$-의사난수 생성기입니다. 정한 자리만 남기는 데는 게이트가 들지 않습니다. $m \le k$이면 출력이 씨앗보다 길지 않아 의사난수 생성기라고 부르지 않지만, 균등한 단어와 $(s, m\varepsilon)$-구별되지 않는다는 것은 같습니다.
:::
