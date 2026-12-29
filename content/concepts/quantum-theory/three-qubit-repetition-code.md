---
title: 세 큐비트 부호
title_en: The Three-Qubit Repetition Codes
aliases: [three-qubit code, three-qubit bit-flip code, repetition code, 세 큐비트 반복 부호, bit-flip code, phase-flip code, 비트 뒤집기 부호, 위상 뒤집기 부호]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B05"]
level: undergrad
summary: "비트를 세 번 되풀이하는 방법을 큐비트로 옮긴 부호가 한 큐비트에 생긴 X 를 정정한다는 것을 복구를 적어 보인다. 같은 부호는 항등사상과 Z 하나를 함께 정정하지 못한다. 자리마다 아다마르 작용소를 쓴 부호에서는 X 와 Z 의 역할이 바뀐다. 이 부호가 상태벡터의 복제가 아니라는 것도 확인한다."
requires: [quantum-code-and-recovery, general-measurement, pauli-group, pauli-and-hadamard-operators, bell-basis, quantum-circuit, quantum-register, rank-one-operators, joint-register, quantum-state-vector, projective-measurement, no-cloning-theorem, unitary-map, dimension-over-a-field, density-operator, span-and-independence-over-a-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 13, 13.1절 Repetition codes, pp.374–384; Lesson 14, 14.2절 Repetition code revisited, pp.409–413"
    checked: original
    note: "출처는 부호로 옮기는 회로와 증후를 재는 회로를 그림으로 주고, 오류와 증후와 고치는 작용소의 표를 적는다. 위상 뒤집기에 쓰는 바뀐 부호도 회로로 설명한다. 이 항목은 증후의 측정을 사영 측정 하나로 적고, 정정하지 못한다는 말을 어떤 복구로도 $\\mathsf{I}$와 함께 정정할 수 없다는 뜻으로 증명한다. (2)의 (ii)처럼 $\\mathsf{Z}_1\\mathsf{Z}_2$, $\\mathsf{Z}_2\\mathsf{Z}_3$의 값으로 증후를 읽는 것은 pp.409–413 에 있다. 예시 '큐비트마다 따로 뒤집히는 잡음'의 확률은 pp.375–376 에, 부호로 옮기는 일이 복제가 아니라는 설명((5))은 pp.376–377 에 있다. 예시 '둘째 큐비트가 뒤집힌 경우'와 반례 '기준 측정으로 다수결을 하는 경우'는 p.377 의 설명과, 반례 '두 자리가 뒤집힌 경우'는 pp.374, 380 의 설명과 겹친다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/error-correction/ThreeQubitCode.v:137 (three_code_correct), :292 (three_code_correct)"
    checked: original
    note: "출처의 형식 증명은 다섯 큐비트의 회로로 부호로 옮기기, 오류, 되돌리기, 풀기를 이어 쓰면 처음의 큐비트가 돌아온다는 것이다. 137 행은 비트 뒤집기, 292 행은 위상 뒤집기의 경우이다."
  - ref: gottesman-quantum-error-correction
    loc: "1절, p.2; 2.3절, p.8"
    checked: original
    note: "p.2 는 반복 부호로 다수결을 하는 것과, 상태벡터를 세 번 복제하는 부호가 없다는 것을 적는다. p.8 은 $Z \\otimes Z \\otimes I$와 $I \\otimes Z \\otimes Z$를 재어 뒤집힌 자리를 읽는다. (2)의 (ii)가 같은 내용이다."
  - ref: knill-laflamme-theory-of-codes
    loc: "2절 An intuitive approach, pp.8–9"
    checked: original
    note: "p.9 의 식 (15)의 두 벡터가 정규화 상수를 빼면 (4)의 부호 $C'$의 기저이고, 식 (16), (17)이 한 자리의 $\\mathsf{Z}$를 고치는 과정이다."
  - ref: de-wolf-quantum-computing
    loc: "21.2절 Classical error-correction, pp.183–184"
    checked: original
    note: "고전 반복 부호에서 두 자리 이상 뒤집힐 확률을 센다. 예시 '큐비트마다 따로 뒤집히는 잡음'과 같은 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{Z}_2^3$, $e_x$, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $\operatorname{proj}$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], 자리에 놓은 작용소는 [[quantum-circuit|양자 회로와 게이트]]의 것이다. 양자 부호, 복구, 정정한다, 정정할 수 있다, $t$개 이하의 오류를 정정한다는 말은 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]], 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$j \in \{1, 2, 3\}$일 때 $\mathsf{X}_j$, $\mathsf{Z}_j$는 세 큐비트의 $j$번째 자리에 놓은 $\mathsf{X}_{(j)}$, $\mathsf{Z}_{(j)}$이고, $\mathsf{X}_0 = \mathsf{Z}_0 = \mathsf{I}$로 둔다. $\mathbb{Z}_2^3$의 원소를 $x_1x_2x_3$으로 적는다. 두 양자 부호
$$
\begin{aligned}
C &= \operatorname{span}_{\mathbb{C}}(e_{000}, e_{111}), \\
C' &= \operatorname{span}_{\mathbb{C}}(u_+ \otimes u_+ \otimes u_+, \\
&\qquad\qquad u_- \otimes u_- \otimes u_-)
\end{aligned}
$$
을 **세 큐비트 부호**(three-qubit code)라 한다. 여기서 $u_+ = \mathsf{H}e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $u_- = \mathsf{H}e_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이다. 다음이 성립한다.

1. (부호로 옮기기) $C$와 $C'$은 $2$차원이다. $u = \alpha e_0 + \beta e_1$이 큐비트의 벡터이면 세 큐비트에서
   $$
   \begin{aligned}
   &\mathsf{CNOT}_{(1, 3)}\mathsf{CNOT}_{(1, 2)}(u \otimes e_{00}) \\
   &\quad = \alpha e_{000} + \beta e_{111}
   \end{aligned}
   $$
   이다.
2. (한 자리의 $\mathsf{X}$를 정정한다) $j \in \{0, 1, 2, 3\}$에 대하여 $P_j$를 $\{\mathsf{X}_jv : v \in C\}$로의 직교사영이라 하자.
   - (i) $(P_0, P_1, P_2, P_3)$은 사영 측정이고 $\mathcal{R} = (\mathsf{X}_jP_j)_{j \in \{0, 1, 2, 3\}}$은 복구이다. $\mathcal{R}$은 $C$에서 $\mathsf{X}_0 = \mathsf{I}$, $\mathsf{X}_1$, $\mathsf{X}_2$, $\mathsf{X}_3$을 정정한다. 단위벡터 $v \in C$에서 $\mathsf{X}_jv$를 $\mathcal{R}$로 재면 확률 $1$로 결과가 $j$이고 측정 뒤 상태벡터는 $v$이다.
   - (ii) 사영 측정 $(P_j)$의 결과는 $\mathsf{Z}_1\mathsf{Z}_2$와 $\mathsf{Z}_2\mathsf{Z}_3$의 값으로 읽을 수 있다. $w \in \operatorname{Ran} P_j$이면 $\mathsf{Z}_1\mathsf{Z}_2w = \varepsilon w$, $\mathsf{Z}_2\mathsf{Z}_3w = \varepsilon'w$이고, $(\varepsilon, \varepsilon')$은 $j = 0, 1, 2, 3$일 때 차례로 $(1, 1)$, $(-1, 1)$, $(-1, -1)$, $(1, -1)$이다.
   - (iii) (다수결) $x \in \mathbb{Z}_2^3$이면 $e_x \in \operatorname{Ran} P_j$인 $j$가 정확히 하나 있고, $x$의 성분 가운데 두 번 이상 나오는 값을 $m$이라 하면 $\mathsf{X}_jP_je_x = e_{mmm}$이다.
3. (정정하지 못하는 것) $k \in \{1, 2, 3\}$이라 하자.
   - (i) 모든 $\alpha, \beta \in \mathbb{C}$에서 $\mathsf{Z}_k(\alpha e_{000} + \beta e_{111}) = \alpha e_{000} - \beta e_{111}$이고, 이것도 $C$의 벡터이다.
   - (ii) $C$에서 $\{\mathsf{I}, \mathsf{Z}_k\}$를 정정할 수 없다. 곧 $\mathsf{I}$와 $\mathsf{Z}_k$를 모두 정정하는 복구는 없다. 따라서 $C$는 $1$개 이하의 오류를 정정하지 못한다. 한편 $\mathsf{Z}_k$ 하나만은 정정할 수 있다. 원소가 하나인 복구 $(\mathsf{Z}_k)$가 정정한다.
   - (iii) $C$에서 $\{\mathsf{X}_1, \mathsf{X}_2\mathsf{X}_3\}$을 정정할 수 없다.
4. (역할을 바꾼 부호) $W = \mathsf{H} \otimes \mathsf{H} \otimes \mathsf{H}$로 두면 $C' = \{Wv : v \in C\}$이고, $j \in \{0, 1, 2, 3\}$에서 $W\mathsf{X}_jW^* = \mathsf{Z}_j$, $W\mathsf{Z}_jW^* = \mathsf{X}_j$이다. 복구 $(\mathsf{Z}_j\,WP_jW^*)_{j \in \{0, 1, 2, 3\}}$은 $C'$에서 $\mathsf{I}$, $\mathsf{Z}_1$, $\mathsf{Z}_2$, $\mathsf{Z}_3$을 정정한다. $k \in \{1, 2, 3\}$이면 $C'$에서 $\{\mathsf{I}, \mathsf{X}_k\}$를 정정할 수 없다.
5. (복제가 아니다) $u = \alpha e_0 + \beta e_1$이 큐비트의 상태벡터일 때, $\alpha e_{000} + \beta e_{111}$과 $u \otimes u \otimes u$가 전역 위상만 다른 것은 정확히 $\alpha\beta = 0$일 때이다.
:::

:::english
$\mathbb{Z}_2^3$, $e_x$, $\mathsf{I}$, $\operatorname{proj}$, $\otimes$, state vectors and global phase, projective measurements, $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{CNOT}$, placed operators, quantum codes, recoveries, the words corrects, correctable and corrects at most $t$ errors, unitary maps, spans and dimensions are as in their entries.

For $j \in \{1, 2, 3\}$, $\mathsf{X}_j$ and $\mathsf{Z}_j$ are $\mathsf{X}_{(j)}$ and $\mathsf{Z}_{(j)}$ placed at the $j$-th position of three qubits, and $\mathsf{X}_0 = \mathsf{Z}_0 = \mathsf{I}$. Elements of $\mathbb{Z}_2^3$ are written $x_1x_2x_3$. The quantum codes $C = \operatorname{span}_{\mathbb{C}}(e_{000}, e_{111})$ and $C' = \operatorname{span}_{\mathbb{C}}(u_+ \otimes u_+ \otimes u_+,\ u_- \otimes u_- \otimes u_-)$ are called **three-qubit codes**, where $u_+ = \mathsf{H}e_0$ and $u_- = \mathsf{H}e_1$. The following hold.

1. (Encoding) $C$ and $C'$ are two-dimensional. For a vector $u = \alpha e_0 + \beta e_1$ of one qubit, $\mathsf{CNOT}_{(1, 3)}\mathsf{CNOT}_{(1, 2)}(u \otimes e_{00}) = \alpha e_{000} + \beta e_{111}$.
2. (One $\mathsf{X}$ is corrected) For $j \in \{0, 1, 2, 3\}$ let $P_j$ be the orthogonal projection onto $\{\mathsf{X}_jv : v \in C\}$.
   - (i) $(P_0, P_1, P_2, P_3)$ is a projective measurement and $\mathcal{R} = (\mathsf{X}_jP_j)_{j \in \{0, 1, 2, 3\}}$ is a recovery. $\mathcal{R}$ corrects $\mathsf{X}_0 = \mathsf{I}$, $\mathsf{X}_1$, $\mathsf{X}_2$, $\mathsf{X}_3$ on $C$. For a unit vector $v \in C$, measuring $\mathsf{X}_jv$ by $\mathcal{R}$ gives the outcome $j$ with probability $1$, and the post-measurement state vector is $v$.
   - (ii) The outcome of $(P_j)$ can be read from the values of $\mathsf{Z}_1\mathsf{Z}_2$ and $\mathsf{Z}_2\mathsf{Z}_3$: for $w \in \operatorname{Ran} P_j$, $\mathsf{Z}_1\mathsf{Z}_2w = \varepsilon w$ and $\mathsf{Z}_2\mathsf{Z}_3w = \varepsilon'w$, where $(\varepsilon, \varepsilon')$ is $(1, 1)$, $(-1, 1)$, $(-1, -1)$, $(1, -1)$ for $j = 0, 1, 2, 3$ respectively.
   - (iii) (Majority) For $x \in \mathbb{Z}_2^3$ there is exactly one $j$ with $e_x \in \operatorname{Ran} P_j$, and if $m$ is the value occurring at least twice among the entries of $x$, then $\mathsf{X}_jP_je_x = e_{mmm}$.
3. (What is not corrected) Let $k \in \{1, 2, 3\}$.
   - (i) $\mathsf{Z}_k(\alpha e_{000} + \beta e_{111}) = \alpha e_{000} - \beta e_{111}$ for all $\alpha, \beta \in \mathbb{C}$, and this is again a vector of $C$.
   - (ii) $\{\mathsf{I}, \mathsf{Z}_k\}$ is not correctable on $C$; that is, no recovery corrects both $\mathsf{I}$ and $\mathsf{Z}_k$. Hence $C$ does not correct at most $1$ error. On the other hand, $\mathsf{Z}_k$ alone is correctable, by the one-element recovery $(\mathsf{Z}_k)$.
   - (iii) $\{\mathsf{X}_1, \mathsf{X}_2\mathsf{X}_3\}$ is not correctable on $C$.
4. (The code with the roles exchanged) With $W = \mathsf{H} \otimes \mathsf{H} \otimes \mathsf{H}$, $C' = \{Wv : v \in C\}$, and $W\mathsf{X}_jW^* = \mathsf{Z}_j$, $W\mathsf{Z}_jW^* = \mathsf{X}_j$ for $j \in \{0, 1, 2, 3\}$. The recovery $(\mathsf{Z}_j\,WP_jW^*)_{j \in \{0, 1, 2, 3\}}$ corrects $\mathsf{I}$, $\mathsf{Z}_1$, $\mathsf{Z}_2$, $\mathsf{Z}_3$ on $C'$. For $k \in \{1, 2, 3\}$, $\{\mathsf{I}, \mathsf{X}_k\}$ is not correctable on $C'$.
5. (Not cloning) For a state vector $u = \alpha e_0 + \beta e_1$ of a qubit, $\alpha e_{000} + \beta e_{111}$ and $u \otimes u \otimes u$ differ only by a global phase exactly when $\alpha\beta = 0$.
:::

## 직관

비트 하나를 지키는 가장 쉬운 방법은 세 번 적는 것입니다. $0$은 $000$, $1$은 $111$로 적으면 하나가 뒤집혀도 다수결로 되찾습니다. 큐비트에서도 기준 기저의 벡터를 이렇게 적을 수 있습니다. $\alpha e_0 + \beta e_1$은 $\alpha e_{000} + \beta e_{111}$이 됩니다.

다수결을 하겠다고 세 큐비트를 기준 측정으로 재면 안 됩니다. 결과로 $000$이나 $111$이 나오면서 $\alpha$와 $\beta$가 사라지기 때문입니다. 알아야 할 것은 세 값이 무엇인지가 아니라 어느 하나가 다른지입니다. "첫째와 둘째가 같은가", "둘째와 셋째가 같은가"만 묻는 사영 측정은 $e_{000}$과 $e_{111}$을 똑같이 대하므로 $\alpha$와 $\beta$를 건드리지 않습니다.

이 부호는 $\mathsf{Z}$에는 무력합니다. $\mathsf{Z}$가 한 번 쓰이면 $\beta$의 부호가 바뀌는데, 그 벡터도 부호 안의 멀쩡한 벡터이기 때문입니다. 자리마다 $\mathsf{H}$를 쓰면 사정이 뒤바뀌어 $\mathsf{Z}$를 고치고 $\mathsf{X}$를 못 고치는 부호가 됩니다.

## 증명

:::idea
$\mathbb{Z}_2^3$의 여덟 원소는 $\{000, 111\}$에서 한 자리를 바꾸었는지, 바꾸었다면 어느 자리인지에 따라 둘씩 네 묶음으로 나뉜다. 이것이 사영 측정이다. 정정하지 못한다는 것은 $e_{000}$과 $e_{111}$에서 상수 $\lambda_j$를 견주어 보인다.
:::

:::hint
복구 $(R_j)$가 $\mathsf{I}$와 $\mathsf{Z}_k$를 상수 $\lambda_j$, $\mu_j$로 정정하면, $e_{000}$에서 $\lambda_j = \mu_j$이고 $e_{111}$에서 $\lambda_j = -\mu_j$이다.
:::

:::proof
이 증명에서 양자 부호와 오류의 이산화를 **K**로 줄여 쓴다. $\delta_0 = 000$, $\delta_1 = 100$, $\delta_2 = 010$, $\delta_3 = 001$로 두면 [[pauli-group|파울리군]]의 (1)에 의해 $\mathsf{X}_je_x = e_{x + \delta_j}$이고, $k \ge 1$이면 $\mathsf{Z}_ke_x = (-1)^{x_k}e_x$이다.

**(1)** $e_{000}$과 $e_{111}$은 정규직교 족이고, (4)에서 보듯 $C'$은 유니터리 사상으로 $C$를 옮긴 것이다. $\mathsf{CNOT}_{(1, 2)}$는 $e_{x_1x_2x_3}$을 $e_{x_1(x_1 + x_2)x_3}$으로, $\mathsf{CNOT}_{(1, 3)}$은 $e_{x_1x_2(x_1 + x_3)}$으로 보내므로 $e_{a00}$은 $e_{aaa}$로 간다. 두 쪽이 모두 $u$에 대하여 선형이므로 식이 성립한다.

**(2)** (i) $\{\mathsf{X}_jv : v \in C\}$는 $e_{\delta_j}$와 $e_{111 + \delta_j}$로 생성된다. 네 쌍 $\{\delta_j, 111 + \delta_j\}$는
$$
\begin{aligned}
&\{000, 111\},\ \{100, 011\}, \\
&\{010, 101\},\ \{001, 110\}
\end{aligned}
$$
이고 $\mathbb{Z}_2^3$을 겹치지 않게 나눈다. $P_j = e_{\delta_j}e_{\delta_j}^* + e_{111 + \delta_j}e_{111 + \delta_j}^*$이므로 두 벡터가 정하는 작용소와 직교사영의 (4)에 의해 $\sum_{j=0}^{3} P_j = \mathsf{I}$이고 $(P_j)$는 사영 측정이다. $\mathsf{X}_j$는 유니터리 사상이다. $v \in C$이면 $P_j\mathsf{X}_jv = \mathsf{X}_jv$이고 $\mathsf{X}_j\mathsf{X}_jv = v$이므로 K 의 (5)의 (ii)에 의해 $\mathcal{R}$은 복구이고 $\mathsf{X}_j$를 정정하며 결과는 확률 $1$로 $j$이다. 측정 뒤 상태벡터는 $\mathsf{X}_jP_j\mathsf{X}_jv = v$이다.

(ii) $e_x$에서 $\mathsf{Z}_1\mathsf{Z}_2$의 값은 $(-1)^{x_1 + x_2}$, $\mathsf{Z}_2\mathsf{Z}_3$의 값은 $(-1)^{x_2 + x_3}$이다. $x$와 $x + 111$에서 값이 같으므로 $x = \delta_j$에서 구하면 된다.

(iii) 네 쌍이 $\mathbb{Z}_2^3$을 나누므로 $j$는 하나이고, $x = mmm + \delta_j$이다. 실제로 $x$는 $mmm$과 많아야 한 자리에서 다르다. 따라서 $\mathsf{X}_jP_je_x = \mathsf{X}_je_x = e_{mmm}$이다.

**(3)** (i) $\mathsf{Z}_ke_{000} = e_{000}$이고 $\mathsf{Z}_ke_{111} = -e_{111}$이다.

(ii) 복구 $(R_j)_{j \in J}$가 있어 모든 $v \in C$에서 $R_jv = \lambda_jv$, $R_j\mathsf{Z}_kv = \mu_jv$라 하자. $v = e_{000}$에서 $\lambda_je_{000} = R_je_{000} = \mu_je_{000}$이고, $v = e_{111}$에서 $-\lambda_je_{111} = R_j(-e_{111}) = \mu_je_{111}$이다. 따라서 $\lambda_j = \mu_j = -\lambda_j$이고 모든 $j$에서 $\lambda_j = 0$이다. 그런데 K 의 (1)에 의해 $\sum_{j \in J} |\lambda_j|^2 = \lVert e_{000} \rVert^2 = 1$이므로 모순이다. $\mathsf{I}$와 $\mathsf{Z}_k$는 모두 $k$번째 자리에만 작용하므로 $C$는 $1$개 이하의 오류를 정정하지 못한다. $\mathsf{Z}_k$는 유니터리 사상이므로 $(\mathsf{Z}_k)$는 복구이고($\mathsf{Z}_k^*\mathsf{Z}_k = \mathsf{I}$), $\mathsf{Z}_k\mathsf{Z}_kv = v$이다.

(iii) 복구 $(R_j)_{j \in J}$가 있어 모든 $v \in C$에서 $R_j\mathsf{X}_1v = \lambda_jv$, $R_j\mathsf{X}_2\mathsf{X}_3v = \mu_jv$라 하자. $\mathsf{X}_1e_{000} = e_{100} = \mathsf{X}_2\mathsf{X}_3e_{111}$이므로 $\lambda_je_{000} = R_je_{100} = \mu_je_{111}$이고 $\lambda_j = 0$이다. 모든 $j$에서 그러므로 $\sum_{j \in J} |\lambda_j|^2 = \lVert \mathsf{X}_1e_{000} \rVert^2 = 1$에 모순이다.

**(4)** $W$는 $e_{000}$, $e_{111}$을 $u_+ \otimes u_+ \otimes u_+$, $u_- \otimes u_- \otimes u_-$로 보내므로 $C' = \{Wv : v \in C\}$이다. $\mathsf{H}^* = \mathsf{H}$, $\mathsf{H}\mathsf{H} = \mathsf{I}$, $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$이므로 자리마다 계산하면 $W\mathsf{X}_jW^* = \mathsf{Z}_j$, $W\mathsf{Z}_jW^* = \mathsf{X}_j$이고 $W^* = W$는 유니터리 사상이다. $W(\mathsf{X}_jP_j)W^* = \mathsf{Z}_j\,WP_jW^*$이므로 K 의 (6)과 (2)에서 정정한다는 문장이 나온다. 어떤 복구가 $C'$에서 $\mathsf{I}$와 $\mathsf{X}_k$를 정정하면, K 의 (6)을 $W^*$에 써서 $C = \{W^*v : v \in C'\}$에서 $\mathsf{I}$와 $W^*\mathsf{X}_kW = \mathsf{Z}_k$를 정정하는 복구를 얻으므로 (3)의 (ii)에 어긋난다.

**(5)** $u \otimes u \otimes u$의 $e_{001}$의 계수는 $\alpha^2\beta$이다. 전역 위상만 다르면 이것이 $0$이므로 $\alpha\beta = 0$이다. 거꾸로 $\beta = 0$이면 $|\alpha| = 1$이고 두 벡터는 $\alpha e_{000}$과 $\alpha^3e_{000}$이므로 전역 위상만 다르다. $\alpha = 0$이어도 같다.
:::

## 예시와 반례

:::example[둘째 큐비트가 뒤집힌 경우]
$v = \tfrac{3}{5}\,e_{000} + \tfrac{4}{5}\,e_{111}$에 $\mathsf{X}_2$가 쓰이면 $\tfrac{3}{5}\,e_{010} + \tfrac{4}{5}\,e_{101}$입니다. $\mathsf{Z}_1\mathsf{Z}_2$와 $\mathsf{Z}_2\mathsf{Z}_3$의 값은 둘 다 $-1$이므로 $j = 2$이고, $\mathsf{X}_2$를 한 번 더 쓰면 $v$로 돌아옵니다. 재는 동안 $\tfrac{3}{5}$과 $\tfrac{4}{5}$는 드러나지도 바뀌지도 않습니다.
:::

:::example[큐비트마다 따로 뒤집히는 잡음]
세 큐비트가 저마다 확률 $p$로 뒤집힌다고 합시다. 곧 $x \in \mathbb{Z}_2^3$에서 $1$인 성분의 개수를 $\operatorname{wt}(x)$라 할 때 [[pauli-group|파울리군]]의 $\mathsf{X}^x$가 확률 $p^{\operatorname{wt}(x)}(1 - p)^{3 - \operatorname{wt}(x)}$으로 쓰입니다. $\operatorname{wt}(x) \le 1$이면 (2)의 $\mathcal{R}$이 $v$를 되찾고, $\operatorname{wt}(x) \ge 2$이면 $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3v$를 남깁니다. 결과를 잊은 [[density-operator|밀도작용소]]([[general-measurement|일반 측정과 크라우스 족]])는 $v' = \mathsf{X}_1\mathsf{X}_2\mathsf{X}_3v$일 때 $(1 - q)\,vv^* + q\,v'v'^*$이고 $q = 3p^2(1 - p) + p^3 = 3p^2 - 2p^3$입니다. $0 < p < \tfrac{1}{2}$이면 $p - q = p(1 - p)(1 - 2p) > 0$이므로 $q < p$입니다.
:::

:::counterexample[기준 측정으로 다수결을 하는 경우]
$\alpha e_{000} + \beta e_{111}$의 세 큐비트를 모두 기준 측정으로 재면 확률 $|\alpha|^2$으로 $e_{000}$, 확률 $|\beta|^2$으로 $e_{111}$이 됩니다. $\alpha\beta \ne 0$이면 처음의 상태벡터로 돌아올 수 없습니다. 오류가 전혀 없었는데도 그렇습니다.
:::

:::counterexample[두 자리가 뒤집힌 경우]
$v = e_{000}$에 $\mathsf{X}_2\mathsf{X}_3$이 쓰이면 $e_{011}$이고, 다수결은 $e_{111}$을 냅니다. $\mathcal{R}$은 첫째 큐비트가 뒤집혔다고 보고 $\mathsf{X}_1$을 씁니다. (3)의 (iii)은 다른 복구를 써도 $\mathsf{X}_1$을 정정하면서 $\mathsf{X}_2\mathsf{X}_3$까지 정정할 수는 없다고 말합니다.
:::

## 확인 질문

:::check[(2)의 복구 $\mathcal{R}$을 $\mathsf{Z}_1v$에 쓰면 무엇이 남을까요? 여기서 $v = \alpha e_{000} + \beta e_{111}$은 단위벡터입니다.]
$\alpha e_{000} - \beta e_{111}$이 그대로 남습니다. 이 벡터는 $C$에 있으므로 결과는 확률 $1$로 $0$이고, 오류가 없었다고 읽힙니다.
:::

:::check[상태벡터를 복제할 수 없는데 어떻게 모든 $u$를 $\alpha e_{000} + \beta e_{111}$로 옮길 수 있을까요?]
이것은 $u$를 세 벌 만든 것이 아니므로 [[no-cloning-theorem|복제 불가능 정리]]에 어긋나지 않습니다. (5)에 의해 $\alpha\beta \ne 0$이면 $u \otimes u \otimes u$와 전역 위상보다 더 다릅니다. 되풀이한 것은 $u$가 아니라 기준 기저의 첨자입니다.
:::
